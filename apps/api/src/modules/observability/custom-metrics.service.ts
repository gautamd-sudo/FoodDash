import { Injectable } from '@nestjs/common';
import { InjectMetric } from '@willsoto/nestjs-prometheus';
import { Counter, Histogram } from 'prom-client';

@Injectable()
export class CustomMetricsService {
  constructor(
    @InjectMetric('db_query_duration_seconds') public readonly dbQueryDuration: Histogram<string>,
    @InjectMetric('socket_events_total') public readonly socketEventsCounter: Counter<string>,
    @InjectMetric('dispatch_latency_seconds') public readonly dispatchLatency: Histogram<string>,
    @InjectMetric('payment_processing_seconds') public readonly paymentDuration: Histogram<string>,
    @InjectMetric('payment_failures_total') public readonly paymentFailures: Counter<string>
  ) {}

  trackDbQuery(operation: string, collection: string, durationMs: number) {
    this.dbQueryDuration.labels(operation, collection).observe(durationMs / 1000);
  }

  trackSocketEvent(event: string, status: 'success' | 'error') {
    this.socketEventsCounter.labels(event, status).inc();
  }

  trackDispatch(durationMs: number) {
    this.dispatchLatency.observe(durationMs / 1000);
  }

  trackPayment(durationMs: number, status: 'success' | 'failure') {
    this.paymentDuration.labels(status).observe(durationMs / 1000);
    if (status === 'failure') {
      this.paymentFailures.inc();
    }
  }
}
