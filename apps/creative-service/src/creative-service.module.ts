import { Module } from '@nestjs/common';
import { CreativeServiceController } from './creative-service.controller';
import { CreativeServiceService } from './creative-service.service';
import { ImageModule } from './image/image.module';
import { VideoModule } from './video/video.module';

@Module({
  imports: [ImageModule, VideoModule],
  controllers: [CreativeServiceController],
  providers: [CreativeServiceService],
})
export class CreativeServiceModule {}
