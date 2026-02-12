import { Module } from '@nestjs/common';
import { BrainServiceController } from './brain-service.controller';
import { BrainServiceService } from './brain-service.service';

@Module({
  imports: [],
  controllers: [BrainServiceController],
  providers: [BrainServiceService],
})
export class BrainServiceModule {}
