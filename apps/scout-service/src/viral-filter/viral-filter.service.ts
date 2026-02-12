import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class ViralFilterService {
  private readonly logger = new Logger(ViralFilterService.name);

  calculateViralScore(product: any, trendData: any): number {
    this.logger.log(`Calculating viral score for ${product.title}`);
    
    let score = 50; // Base score

    // 1. Trend Volume Impact
    if (trendData && trendData.default && trendData.default.timelineData) {
       const timeline = trendData.default.timelineData;
       const lastPoint = timeline[timeline.length - 1];
       if (lastPoint && lastPoint.value && lastPoint.value[0] > 75) {
         score += 20; // High trend
       } else if (lastPoint && lastPoint.value && lastPoint.value[0] > 50) {
         score += 10; // Medium trend
       }
    }

    // 2. Price/Offer Impact (Lower price usually converts better for impulse buys)
    if (product.price && product.price !== 'N/A') {
      const priceValue = parseFloat(product.price.replace('R$', '').replace('.', '').replace(',', '.'));
      if (!isNaN(priceValue) && priceValue < 100) {
        score += 10; // Cheap/Impulse buy range
      }
    }

    // 3. Keyword matching
    const viralKeywords = ['tiktok', 'viral', 'trend', 'novidade', 'oferta', 'promoção'];
    if (product.title) {
      const titleLower = product.title.toLowerCase();
      const hasViralKeyword = viralKeywords.some(k => titleLower.includes(k));
      if (hasViralKeyword) {
        score += 15;
      }
    }

    return Math.min(score, 100);
  }
}
