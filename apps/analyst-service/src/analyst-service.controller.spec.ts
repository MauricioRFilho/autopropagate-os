import { Test, TestingModule } from '@nestjs/testing';
import { AnalystServiceController } from './analyst-service.controller';
import { AnalystServiceService } from './analyst-service.service';

describe('AnalystServiceController', () => {
  let analystServiceController: AnalystServiceController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AnalystServiceController],
      providers: [AnalystServiceService],
    }).compile();

    analystServiceController = app.get<AnalystServiceController>(AnalystServiceController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(analystServiceController.getHello()).toBe('Hello World!');
    });
  });
});
