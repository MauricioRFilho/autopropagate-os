import { Module } from '@nestjs/common';
import { CreativeServiceController } from './creative-service.controller';
import { CreativeServiceService } from './creative-service.service';

@Module({
  imports: [],
  controllers: [CreativeServiceController],
  providers: [CreativeServiceService],
})
export class CreativeServiceModule {}
