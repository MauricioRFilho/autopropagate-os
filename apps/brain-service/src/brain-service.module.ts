import { Module } from '@nestjs/common';
import { BrainServiceController } from './brain-service.controller';
import { BrainServiceService } from './brain-service.service';
import { AiModule } from './ai/ai.module';
import { BrandMemoryModule } from './brand-memory/brand-memory.module';
import { PromptModule } from './prompt/prompt.module';

@Module({
  imports: [AiModule, BrandMemoryModule, PromptModule],
  controllers: [BrainServiceController],
  providers: [BrainServiceService],
})
export class BrainServiceModule {}
