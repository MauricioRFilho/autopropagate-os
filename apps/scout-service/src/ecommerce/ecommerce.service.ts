import { Injectable, Logger } from '@nestjs/common';
import { ScraperService } from '../scraper/scraper.service';
import * as cheerio from 'cheerio';

@Injectable()
export class EcommerceService {
  private readonly logger = new Logger(EcommerceService.name);

  constructor(private readonly scraperService: ScraperService) {}

  async searchAmazon(query: string): Promise<any[]> {
    const url = `https://www.amazon.com.br/s?k=${encodeURIComponent(query)}`;
    try {
      this.logger.log(`Searching Amazon for: ${query}`);
      const html = await this.scraperService.scrapeUrl(url);
      const $ = cheerio.load(html);
      const products: any[] = [];

      $('.s-result-item[data-component-type="s-search-result"]').each((_, element) => {
        const title = $(element).find('h2 a span').text().trim();
        const priceWhole = $(element).find('.a-price-whole').first().text().trim();
        const priceFraction = $(element).find('.a-price-fraction').first().text().trim();
        const price = priceWhole ? `${priceWhole},${priceFraction}` : 'N/A';
        const link = 'https://www.amazon.com.br' + $(element).find('h2 a').attr('href');
        const image = $(element).find('img.s-image').attr('src');

        if (title) {
          products.push({ title, price, link, image, platform: 'amazon' });
        }
      });

      return products;
    } catch (error) {
      this.logger.error(`Error searching Amazon for ${query}`, error);
      return [];
    }
  }

  async searchShopee(query: string): Promise<any[]> {
    const url = `https://shopee.com.br/search?keyword=${encodeURIComponent(query)}`;
    try {
      this.logger.log(`Searching Shopee for: ${query}`);
      // Playwright is needed for Shopee as it's heavy CSR
      const html = await this.scraperService.scrapeUrl(url);
      const $ = cheerio.load(html);
      const products: any[] = [];

      // Shopee selectors are unstable, this is a best-effort attempt
      // Often better to look for JSON in script tags
      $('div[data-sqe="item"]').each((_, element) => {
         const title = $(element).find('div[data-sqe="name"]').text().trim();
         const price = $(element).find('span._3c5u7X').text().trim(); // Example selector, likely wrong
         const link = 'https://shopee.com.br' + $(element).find('a').attr('href');
         
         if (title) {
             products.push({ title, price, link, platform: 'shopee' });
         }
      });

      return products;
    } catch (error) {
      this.logger.error(`Error searching Shopee for ${query}`, error);
      return [];
    }
  }
}
