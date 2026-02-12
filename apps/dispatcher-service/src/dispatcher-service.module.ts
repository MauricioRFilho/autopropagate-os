import { Module } from '@nestjs/common';
import { DispatcherServiceController } from './dispatcher-service.controller';
import { DispatcherServiceService } from './dispatcher-service.service';
import { SchedulerModule } from './scheduler/scheduler.module';
import { SocialMediaModule } from './social-media/social-media.module';
import { BullModule } from '@nestjs/bullmq';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot(),
    BullModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        connection: {
          host: configService.get('REDIS_HOST', 'localhost'),
          port: configService.get('REDIS_PORT', 6379),
        },
      }),
      inject: [ConfigService],
    }),
    SchedulerModule,
    SocialMediaModule
  ],
  controllers: [DispatcherServiceController],
  providers: [DispatcherServiceService],
})
export class DispatcherServiceModule {}
