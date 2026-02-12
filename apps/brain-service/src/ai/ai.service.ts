import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ChatAnthropic } from '@langchain/anthropic';
import { HumanMessage, SystemMessage } from '@langchain/core/messages';

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private model: ChatAnthropic;

  constructor(private configService: ConfigService) {
    this.model = new ChatAnthropic({
      apiKey: this.configService.get<string>('ANTHROPIC_API_KEY'),
      modelName: 'claude-3-5-sonnet-20240620', // Or fetching from env
      temperature: 0.7,
    });
  }

  async generateScript(productName: string, productDetails: any, vibe: string = 'Humorous'): Promise<string> {
    this.logger.log(`Generating script for ${productName} with vibe ${vibe}`);
    
    const systemPrompt = `You are a world-class social media strategist and scriptwriter directly inspired by TikTok trends. 
    Your goal is to create viral short-video scripts (Reels/TikTok).
    Tone: ${vibe}.
    Format: Return ONLY the script with visual cues in brackets [Visual: ...].`;

    const userPrompt = `Product: ${productName}
    Details: ${JSON.stringify(productDetails)}
    
    Create a 30-second script that hooks the viewer in the first 3 seconds.`;

    try {
      const response = await this.model.invoke([
        new SystemMessage(systemPrompt),
        new HumanMessage(userPrompt),
      ]);
      return response.content as string;
    } catch (error) {
      this.logger.error('Error generating script', error);
      throw error;
    }
  }

  async generateCaption(productName: string, platform: string): Promise<string> {
    const prompt = `Write a viral caption for ${productName} on ${platform}. Include 3-5 relevant hashtags. Keep it punchy.`;
    const response = await this.model.invoke([new HumanMessage(prompt)]);
    return response.content as string;
  }
}
