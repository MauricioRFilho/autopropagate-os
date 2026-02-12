import { Test, TestingModule } from '@nestjs/testing';
import { SocialMediaService } from './social-media.service';

describe('SocialMediaService', () => {
  let service: SocialMediaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SocialMediaService],
    }).compile();

    service = module.get<SocialMediaService>(SocialMediaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should post to Instagram', async () => {
    const result = await service.postToInstagram({ caption: 'Test' });
    expect(result.success).toBe(true);
    expect(result.postId).toContain('ig_');
  });

  it('should post to TikTok', async () => {
    const result = await service.postToTikTok('http://video.url', 'Test Caption');
    expect(result.success).toBe(true);
    expect(result.postId).toContain('tt_');
  });
});
