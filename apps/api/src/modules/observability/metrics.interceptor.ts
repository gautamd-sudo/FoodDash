import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { InjectMetric } from '@willsoto/nestjs-prometheus';
import { Histogram, Counter } from 'prom-client';

@Injectable()
export class MetricsInterceptor implements NestInterceptor {
  constructor(
    @InjectMetric('http_request_duration_seconds') private readonly histogram: Histogram<string>,
    @InjectMetric('http_requests_total') private readonly counter: Counter<string>
  ) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest();
    const { method, route } = req;
    const path = route ? route.path : req.path;

    const endTimer = this.histogram.startTimer();

    return next.handle().pipe(
      tap({
        next: () => {
          const res = context.switchToHttp().getResponse();
          const statusCode = res.statusCode;
          this.counter.labels(method, path, statusCode.toString()).inc();
          endTimer({ method, path, status_code: statusCode.toString() });
        },
        error: (err) => {
          const statusCode = err.status || 500;
          this.counter.labels(method, path, statusCode.toString()).inc();
          endTimer({ method, path, status_code: statusCode.toString() });
        }
      })
    );
  }
}
