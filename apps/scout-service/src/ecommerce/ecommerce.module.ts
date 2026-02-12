import { Module } from '@nestjs/common';
import { EcommerceService } from './ecommerce.service';
import { ScraperModule } from '../scraper/scraper.module';

@Module({
  imports: [ScraperModule],
  providers: [EcommerceService],
})
export class EcommerceModule {}
