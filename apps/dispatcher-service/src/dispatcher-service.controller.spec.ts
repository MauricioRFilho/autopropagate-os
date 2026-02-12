import { Test, TestingModule } from '@nestjs/testing';
import { DispatcherServiceController } from './dispatcher-service.controller';
import { DispatcherServiceService } from './dispatcher-service.service';

describe('DispatcherServiceController', () => {
  let dispatcherServiceController: DispatcherServiceController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [DispatcherServiceController],
      providers: [DispatcherServiceService],
    }).compile();

    dispatcherServiceController = app.get<DispatcherServiceController>(DispatcherServiceController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(dispatcherServiceController.getHello()).toBe('Hello World!');
    });
  });
});
