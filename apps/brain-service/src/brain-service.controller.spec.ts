import { Test, TestingModule } from '@nestjs/testing';
import { BrainServiceController } from './brain-service.controller';
import { BrainServiceService } from './brain-service.service';

describe('BrainServiceController', () => {
  let brainServiceController: BrainServiceController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [BrainServiceController],
      providers: [BrainServiceService],
    }).compile();

    brainServiceController = app.get<BrainServiceController>(BrainServiceController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(brainServiceController.getHello()).toBe('Hello World!');
    });
  });
});
