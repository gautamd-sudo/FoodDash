import { Controller, Get, Param, Inject } from '@nestjs/common';
import { TimelineService } from './timeline.service';

@Controller('timeline')
export class TimelineController {
  constructor(@Inject(TimelineService) private readonly timelineService: TimelineService) {}

  @Get(':orderId')
  async getTimelineEvents(@Param('orderId') orderId: string) {
    return this.timelineService.getEventsForOrder(orderId);
  }
}
