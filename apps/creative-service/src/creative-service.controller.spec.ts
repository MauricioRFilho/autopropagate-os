import { Test, TestingModule } from '@nestjs/testing';
import { CreativeServiceController } from './creative-service.controller';
import { CreativeServiceService } from './creative-service.service';

describe('CreativeServiceController', () => {
  let creativeServiceController: CreativeServiceController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [CreativeServiceController],
      providers: [CreativeServiceService],
    }).compile();

    creativeServiceController = app.get<CreativeServiceController>(CreativeServiceController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(creativeServiceController.getHello()).toBe('Hello World!');
    });
  });
});
