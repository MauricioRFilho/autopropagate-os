import { Test, TestingModule } from '@nestjs/testing';
import { VideoService } from './video.service';

// Mock Remotion dependencies
jest.mock('@remotion/bundler', () => ({
  bundle: jest.fn().mockResolvedValue('/tmp/bundle.js'),
}));
jest.mock('@remotion/renderer', () => ({
  getCompositions: jest.fn().mockResolvedValue([{ id: 'MainVideo' }]),
  renderMedia: jest.fn().mockResolvedValue(undefined),
}));

describe('VideoService', () => {
  let service: VideoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [VideoService],
    }).compile();

    service = module.get<VideoService>(VideoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should generate a video', async () => {
    const result = await service.generateVideo('Test Title', 'Test Description');
    expect(result).toContain('.mp4');
  });
});
