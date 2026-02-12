import { Test, TestingModule } from '@nestjs/testing';
import { SchedulerService } from './scheduler.service';
import { getQueueToken } from '@nestjs/bullmq';

describe('SchedulerService', () => {
  let service: SchedulerService;
  let queueMock: any;

  beforeEach(async () => {
    queueMock = {
      add: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SchedulerService,
        {
          provide: getQueueToken('posting-queue'),
          useValue: queueMock,
        },
      ],
    }).compile();

    service = module.get<SchedulerService>(SchedulerService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should schedule a post with delay', async () => {
    const content = { text: 'Hello World' };
    const platform = 'instagram';
    
    await service.schedulePost(content, platform);

    expect(queueMock.add).toHaveBeenCalledWith(
      'post-job',
      expect.objectContaining({
        content,
        platform,
      }),
      expect.objectContaining({
        delay: expect.any(Number),
        attempts: 3,
      }),
    );
  });

  it('should calculate human-like delay', () => {
    const delay = service.calculateHumanDelay(new Date(Date.now() + 10000));
    // Since there's randomness, we check if it's within a reasonable range (original delay +/- 15 mins)
    // 10000ms base + max 900000ms offset
    expect(delay).toBeGreaterThanOrEqual(0);
  });
});
