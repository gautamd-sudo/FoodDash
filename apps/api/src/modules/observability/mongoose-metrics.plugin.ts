import { Schema } from 'mongoose';
import { CustomMetricsService } from './custom-metrics.service';

export function mongooseMetricsPlugin(schema: Schema, options: { metricsService: CustomMetricsService }) {
  const { metricsService } = options;

  const methods = ['find', 'findOne', 'findOneAndUpdate', 'insertMany', 'save', 'updateOne', 'updateMany', 'deleteOne', 'deleteMany', 'aggregate'];

  methods.forEach((method) => {
    schema.pre(method as any, function (this: any, next) {
      this._startTime = Date.now();
      next();
    });

    schema.post(method as any, function (this: any, _res: any, next: any) {
      if (this._startTime) {
        const duration = Date.now() - this._startTime;
        const collection = this.mongooseCollection ? this.mongooseCollection.name : 'unknown';
        metricsService.trackDbQuery(method, collection, duration);
      }
      if (typeof next === 'function') next();
    });
  });
}
