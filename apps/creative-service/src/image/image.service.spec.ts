import { Test, TestingModule } from '@nestjs/testing';
import { ImageService } from './image.service';

describe('ImageService', () => {
  let service: ImageService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ImageService],
    }).compile();

    service = module.get<ImageService>(ImageService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return a placeholder image url', async () => {
    const prompt = 'A futuristic city';
    const result = await service.generateImage(prompt);
    expect(result).toContain('https://placehold.co');
    expect(result).toContain(encodeURIComponent(prompt.substring(0, 50)));
  });
});
