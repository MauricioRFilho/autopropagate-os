import { Test, TestingModule } from '@nestjs/testing';
import { AnalyticsController } from './analytics.controller';
import { AnalyticsService } from './analytics.service';

describe('AnalyticsController', () => {
  let controller: AnalyticsController;
  let service: AnalyticsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AnalyticsController],
      providers: [AnalyticsService],
    }).compile();

    controller = module.get<AnalyticsController>(AnalyticsController);
    service = module.get<AnalyticsService>(AnalyticsService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should process affiliate webhook', async () => {
    const data = { id: 'test_id', type: 'conversion', amount: 100 };
    const result = await controller.handleAffiliateWebhook(data);
    expect(result).toEqual({ status: 'processed' });
    expect(service.getMetrics()).toContainEqual(expect.objectContaining({ id: 'test_id' }));
  });
});
