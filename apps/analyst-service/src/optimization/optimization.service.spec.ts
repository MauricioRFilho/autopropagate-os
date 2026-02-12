import { Test, TestingModule } from '@nestjs/testing';
import { OptimizationService } from './optimization.service';

describe('OptimizationService', () => {
  let service: OptimizationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [OptimizationService],
    }).compile();

    service = module.get<OptimizationService>(OptimizationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should reinforce strategy on positive performance', async () => {
    const metrics = Array(10).fill({ type: 'conversion' }); // Mock high performance
    const result = await service.optimizeStrategy(metrics);
    expect(result.action).toBe('maintain');
  });

  it('should explore new strategy on low performance', async () => {
    const metrics: any[] = []; // Mock low performance
    const result = await service.optimizeStrategy(metrics);
    expect(result.action).toBe('update');
  });
});
