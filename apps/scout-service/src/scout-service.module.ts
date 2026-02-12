import { Module } from '@nestjs/common';
import { ScoutServiceController } from './scout-service.controller';
import { ScoutServiceService } from './scout-service.service';
import { ScraperModule } from './scraper/scraper.module';
import { TrendsModule } from './trends/trends.module';
import { EcommerceModule } from './ecommerce/ecommerce.module';
import { ViralFilterModule } from './viral-filter/viral-filter.module';

@Module({
  imports: [ScraperModule, TrendsModule, EcommerceModule, ViralFilterModule],
  controllers: [ScoutServiceController],
  providers: [ScoutServiceService],
})
export class ScoutServiceModule {}
