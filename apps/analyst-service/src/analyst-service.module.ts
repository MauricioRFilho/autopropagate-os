import { Module } from '@nestjs/common';
import { AnalystServiceController } from './analyst-service.controller';
import { AnalystServiceService } from './analyst-service.service';

@Module({
  imports: [],
  controllers: [AnalystServiceController],
  providers: [AnalystServiceService],
})
export class AnalystServiceModule {}
