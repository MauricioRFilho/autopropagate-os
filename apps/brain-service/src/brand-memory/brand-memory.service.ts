import { Injectable, Logger } from '@nestjs/common';

export interface BrandVoice {
  id: string;
  name: string;
  tone: string; // e.g., "Witty", "Professional", "GenZ"
  keywords: string[];
  forbiddenWords: string[];
}

@Injectable()
export class BrandMemoryService {
  private readonly logger = new Logger(BrandMemoryService.name);

  // In-memory mock for now
  private brandVoices: Map<string, BrandVoice> = new Map([
    ['default', {
      id: 'default',
      name: 'Default Brand',
      tone: 'Energetic and Informative',
      keywords: ['viral', 'trending', 'must-have'],
      forbiddenWords: ['boring', 'slow', 'expensive']
    }]
  ]);

  async getBrandVoice(brandId: string): Promise<BrandVoice> {
    this.logger.log(`Retrieving voice for brand ${brandId}`);
    return this.brandVoices.get(brandId) || this.brandVoices.get('default')!;
  }

  /**
   * Simulates retrieving similar high-performing content from a Vector DB
   * @param query The current context or product description
   */
  async retrieveSimilarSuccessfulContent(query: string): Promise<string[]> {
    this.logger.log(`Searching vector DB for content similar to: ${query}`);
    // Mock return - in production this would query Pinecone/Weaviate
    return [
      "Previous hit: '5 reasons you need this gadget' (1M views)",
      "Previous hit: 'POV: You just bought the best thing ever' (500k views)"
    ];
  }
}
