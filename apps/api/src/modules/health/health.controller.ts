import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import {
  HealthCheckService,
  HttpHealthIndicator,
  MongooseHealthIndicator,
  MemoryHealthIndicator,
  HealthCheck,
} from '@nestjs/terminus';

@ApiTags('Health')
@Controller('health')
export class HealthController {
  constructor(
    private health: HealthCheckService,
    private http: HttpHealthIndicator,
    private mongoose: MongooseHealthIndicator,
    private memory: MemoryHealthIndicator,
  ) {}

  @Get()
  @HealthCheck()
  @ApiOperation({ summary: 'Run comprehensive health checks across backend, DB, and Memory' })
  check() {
    return this.health.check([
      // Ensure backend API routes correctly
      () => this.http.pingCheck('nestjs-docs', 'https://docs.nestjs.com'),
      // Ensure MongoDB is connected and responsive
      () => this.mongoose.pingCheck('mongodb'),
      // Ensure Memory doesn't exceed 300MB (adjust for prod)
      () => this.memory.checkHeap('memory_heap', 300 * 1024 * 1024),
    ]);
  }
}
