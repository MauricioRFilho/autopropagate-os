import { Module } from '@nestjs/common';
import { BrandMemoryService } from './brand-memory.service';

@Module({
  providers: [BrandMemoryService]
})
export class BrandMemoryModule {}
