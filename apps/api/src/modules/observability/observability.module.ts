import { Module, Global } from '@nestjs/common';
import { PrometheusModule, makeHistogramProvider, makeCounterProvider } from '@willsoto/nestjs-prometheus';
import { LoggerService } from './logger.service';
import { CustomMetricsService } from './custom-metrics.service';
import { MetricsInterceptor } from './metrics.interceptor';
import { APP_INTERCEPTOR } from '@nestjs/core';

@Global()
@Module({
  imports: [
    PrometheusModule.register({
      path: '/metrics',
      defaultMetrics: {
        enabled: true,
      },
    }),
  ],
  providers: [
    LoggerService,
    CustomMetricsService,
    {
      provide: APP_INTERCEPTOR,
      useClass: MetricsInterceptor,
    },
    makeHistogramProvider({
      name: 'http_request_duration_seconds',
      help: 'Duration of HTTP requests in seconds',
      labelNames: ['method', 'path', 'status_code'],
      buckets: [0.1, 0.3, 0.5, 1, 1.5, 2, 5],
    }),
    makeCounterProvider({
      name: 'http_requests_total',
      help: 'Total number of HTTP requests',
      labelNames: ['method', 'path', 'status_code'],
    }),
    makeHistogramProvider({
      name: 'db_query_duration_seconds',
      help: 'Duration of MongoDB queries in seconds',
      labelNames: ['operation', 'collection'],
      buckets: [0.01, 0.05, 0.1, 0.5, 1, 2],
    }),
    makeCounterProvider({
      name: 'socket_events_total',
      help: 'Total number of Socket.io events',
      labelNames: ['event', 'status'],
    }),
    makeHistogramProvider({
      name: 'dispatch_latency_seconds',
      help: 'Time taken to dispatch an order to a driver',
      buckets: [1, 5, 10, 30, 60, 120, 300],
    }),
    makeHistogramProvider({
      name: 'payment_processing_seconds',
      help: 'Time taken to process payments',
      labelNames: ['status'],
      buckets: [0.5, 1, 2, 5, 10],
    }),
    makeCounterProvider({
      name: 'payment_failures_total',
      help: 'Total number of failed payment attempts',
    }),
  ],
  exports: [LoggerService, CustomMetricsService],
})
export class ObservabilityModule {}
