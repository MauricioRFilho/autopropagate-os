import { Injectable, Logger } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';

@Injectable()
export class SchedulerService {
  private readonly logger = new Logger(SchedulerService.name);

  constructor(@InjectQueue('posting-queue') private postingQueue: Queue) {}

  async schedulePost(content: any, platform: string, scheduledTime?: Date): Promise<void> {
    const delay = this.calculateHumanDelay(scheduledTime);
    this.logger.log(`Scheduling post for ${platform} with delay: ${delay}ms`);
    
    await this.postingQueue.add('post-job', {
      content,
      platform,
      timestamp: new Date().toISOString(),
    }, {
      delay,
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 5000,
      },
    });
  }

  calculateHumanDelay(scheduledTime?: Date): number {
    const now = Date.now();
    let targetTime = scheduledTime ? scheduledTime.getTime() : now;
    
    // Add randomness: +/- 15 minutes to avoid exact hour patterns
    const randomOffset = (Math.random() * 30 - 15) * 60 * 1000; 
    targetTime += randomOffset;

    let delay = targetTime - now;
    return delay > 0 ? delay : 0; // Ensure non-negative delay
  }
}
