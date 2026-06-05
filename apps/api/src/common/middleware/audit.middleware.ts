import { Injectable, NestMiddleware, Inject } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { AuditService } from '../../modules/audit/audit.service';

@Injectable()
export class AuditMiddleware implements NestMiddleware {
  constructor(@Inject(AuditService) private readonly auditService: AuditService) {}

  use(req: Request, res: Response, next: NextFunction) {
    // Only track mutating requests to save space, or specific critical GETs
    const isMutatingRequest = ['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method);
    
    // Ignore purely structural routes or health checks if any exist
    const isIgnoredRoute = req.originalUrl.includes('/health');

    if (!isMutatingRequest || isIgnoredRoute) {
      return next();
    }

    const startTime = Date.now();
    
    // Intercept response finish
    res.on('finish', () => {
      const { statusCode } = res;
      
      // Attempt to extract user from req if auth guard passed
      // Usually user is populated at req.user after JwtAuthGuard
      const user: any = (req as any).user;
      
      let action = 'UNKNOWN_ACTION';
      if (req.originalUrl.includes('/auth/login')) action = 'USER_LOGIN';
      else if (req.originalUrl.includes('/orders')) action = 'ORDER_MANAGEMENT';
      else if (req.originalUrl.includes('/checkout')) action = 'CHECKOUT_PROCESS';
      else if (req.originalUrl.includes('/admin')) action = 'ADMIN_OPERATION';
      else if (req.originalUrl.includes('/restaurants')) action = 'RESTAURANT_OPERATION';
      else if (req.originalUrl.includes('/drivers')) action = 'DRIVER_OPERATION';
      else action = `HTTP_${req.method}`;

      // Mask sensitive info
      const bodyToLog = { ...req.body };
      if (bodyToLog.password) bodyToLog.password = '***';
      if (bodyToLog.token) bodyToLog.token = '***';

      this.auditService.createLog({
        userId: user?.id || user?._id || undefined,
        role: user?.role || 'ANONYMOUS',
        action,
        method: req.method,
        url: req.originalUrl,
        ipAddress: req.ip || req.socket.remoteAddress || '',
        userAgent: req.headers['user-agent'] || '',
        requestBody: bodyToLog,
        statusCode,
      });
    });

    next();
  }
}
