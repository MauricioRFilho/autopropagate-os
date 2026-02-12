import { Injectable, Logger } from '@nestjs/common';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const googleTrends = require('google-trends-api');

@Injectable()
export class TrendsService {
  private readonly logger = new Logger(TrendsService.name);

  async getDailyTrends(geo: string = 'BR'): Promise<any> {
    try {
      this.logger.log(`Fetching daily trends for ${geo}`);
      const result = await googleTrends.dailyTrends({ geo });
      return JSON.parse(result);
    } catch (error) {
      this.logger.error(`Failed to fetch daily trends for ${geo}`, error);
      throw error;
    }
  }

  async getInterestOverTime(keyword: string): Promise<any> {
    try {
      this.logger.log(`Fetching interest over time for ${keyword}`);
      const result = await googleTrends.interestOverTime({ keyword });
      return JSON.parse(result);
    } catch (error) {
      this.logger.error(`Failed to fetch interest for ${keyword}`, error);
      throw error;
    }
  }
}
