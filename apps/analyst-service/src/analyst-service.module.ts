import { Module } from '@nestjs/common';
import { AnalystServiceController } from './analyst-service.controller';
import { AnalystServiceService } from './analyst-service.service';
import { AnalyticsModule } from './analytics/analytics.module';
import { OptimizationModule } from './optimization/optimization.module';

@Module({
  imports: [AnalyticsModule, OptimizationModule],
  controllers: [AnalystServiceController],
  providers: [AnalystServiceService],
})
export class AnalystServiceModule {}
