import { Module } from '@nestjs/common';
import { ViralFilterService } from './viral-filter.service';

@Module({
  providers: [ViralFilterService]
})
export class ViralFilterModule {}
