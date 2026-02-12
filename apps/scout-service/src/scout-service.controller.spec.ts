import { Test, TestingModule } from '@nestjs/testing';
import { ScoutServiceController } from './scout-service.controller';
import { ScoutServiceService } from './scout-service.service';

describe('ScoutServiceController', () => {
  let scoutServiceController: ScoutServiceController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [ScoutServiceController],
      providers: [ScoutServiceService],
    }).compile();

    scoutServiceController = app.get<ScoutServiceController>(ScoutServiceController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(scoutServiceController.getHello()).toBe('Hello World!');
    });
  });
});
