import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Logger } from '@nestjs/common';
import sgMail from '@sendgrid/mail';
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Note: set apiKey in production, e.g. sgMail.setApiKey(process.env.SENDGRID_API_KEY)
sgMail.setApiKey('SG.mock_api_key_for_development');

export interface EmailJobData {
  to: string;
  templateName: string;
  context: any;
  subject: string;
}

@Processor('email')
export class EmailProcessor extends WorkerHost {
  private readonly logger = new Logger(EmailProcessor.name);
  private templatesCache: Map<string, string> = new Map();

  constructor() {
    super();
    // Preload templates (In a real app, this might be loaded synchronously or asynchronously)
    this.preloadTemplates();
  }

  private preloadTemplates() {
    const templatesDir = path.join(__dirname, 'templates');
    if (!fs.existsSync(templatesDir)) {
      this.logger.warn(`Templates directory not found: ${templatesDir}`);
      return;
    }

    const files = fs.readdirSync(templatesDir);
    for (const file of files) {
      if (file.endsWith('.html')) {
        const content = fs.readFileSync(path.join(templatesDir, file), 'utf-8');
        const templateName = file.replace('.html', '');
        this.templatesCache.set(templateName, content);
      }
    }
  }

  // Simple template engine that replaces {{key}} or {{nested.key}} with context values
  private compileTemplate(templateString: string, context: any): string {
    return templateString.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, path) => {
      const keys = path.split('.');
      let val = context;
      for (const key of keys) {
        if (val === undefined || val === null) break;
        val = val[key];
      }
      return val !== undefined ? String(val) : '';
    });
  }

  async process(job: Job<EmailJobData, any, string>): Promise<any> {
    const { to, subject, templateName, context } = job.data;
    
    this.logger.log(`Processing email job ${job.id} for ${to}`);

    try {
      let htmlContent = '';
      const rawTemplate = this.templatesCache.get(templateName);
      
      if (rawTemplate) {
        htmlContent = this.compileTemplate(rawTemplate, context);
      } else {
        // Fallback simple content if template missing
        this.logger.warn(`Template ${templateName} not found in cache. Using fallback.`);
        htmlContent = `<p>${JSON.stringify(context)}</p>`;
      }

      const msg = {
        to,
        from: 'noreply@fooddash.example.com', // Verified sender
        subject,
        html: htmlContent,
      };

      // In production, we'd uncomment this. 
      // Using try/catch to simulate SendGrid if API key is mock
      if (process.env.NODE_ENV !== 'test') {
        // await sgMail.send(msg);
        this.logger.log(`[SendGrid MOCK] Sent ${templateName} email to ${to}`);
      }

      return { success: true };
    } catch (error: any) {
      this.logger.error(`Failed to send email to ${to}: ${error.message}`);
      throw error; // Trigger BullMQ retry
    }
  }
}
