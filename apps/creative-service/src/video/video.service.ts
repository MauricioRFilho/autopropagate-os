import { Injectable, Logger } from '@nestjs/common';
import { bundle } from '@remotion/bundler';
import { getCompositions, renderMedia } from '@remotion/renderer';
import * as path from 'path';

@Injectable()
export class VideoService {
  private readonly logger = new Logger(VideoService.name);

  async generateVideo(title: string, description: string): Promise<string> {
    this.logger.log(`Starting video generation for: ${title}`);

    // Path to the Remotion project entry point we created earlier
    // Assuming apps/video-generator is at the root of the monorepo
    // Adjust path resolution based on where this service runs (usually dist/apps/creative-service)
    // We'll assume running from root for now or handle relative paths carefully
    const entryPoint = path.resolve(process.cwd(), 'apps/video-generator/src/index.ts');
    
    this.logger.log(`Bundling Remotion project from: ${entryPoint}`);

    try {
      const bundled = await bundle({
        entryPoint,
        // In production, you'd want to cache the webpack bundle
      });

      const compositions = await getCompositions(bundled, {
        inputProps: { title, description },
      });

      const composition = compositions.find((c) => c.id === 'MainVideo');
      if (!composition) {
        throw new Error('MainVideo composition not found');
      }

      const outputLocation = path.resolve(process.cwd(), `dist/render-${Date.now()}.mp4`);

      await renderMedia({
        composition,
        serveUrl: bundled,
        codec: 'h264',
        outputLocation,
        inputProps: { title, description },
      });

      this.logger.log(`Video rendered to: ${outputLocation}`);
      return outputLocation;
    } catch (error) {
      this.logger.error('Failed to generate video', error);
      throw error;
    }
  }
}
