import { Controller, Post, Body, Logger } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';

@Controller('analytics')
export class AnalyticsController {
  private readonly logger = new Logger(AnalyticsController.name);

  constructor(private readonly analyticsService: AnalyticsService) {}

  @Post('webhook/affiliate')
  async handleAffiliateWebhook(@Body() data: any) {
    this.logger.log(`Received affiliate webhook: ${JSON.stringify(data)}`);
    return this.analyticsService.processAffiliateData(data);
  }
}
