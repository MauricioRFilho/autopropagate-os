import { Injectable, OnModuleDestroy, Logger } from '@nestjs/common';
import { chromium, Browser, Page } from 'playwright';

@Injectable()
export class ScraperService implements OnModuleDestroy {
  private readonly logger = new Logger(ScraperService.name);
  private browser: Browser | null = null;

  async onModuleDestroy() {
    await this.closeBrowser();
  }

  /**
   * Scrapes the content of a given URL.
   * launches browser if not already running.
   */
  async scrapeUrl(url: string): Promise<string> {
    await this.ensureBrowser();
    const page = await this.browser!.newPage();
    try {
      this.logger.log(`Scraping URL: ${url}`);
      await page.goto(url, { waitUntil: 'domcontentloaded' });
      const content = await page.content();
      return content;
    } catch (error) {
      this.logger.error(`Failed to scrape ${url}`, error);
      throw error;
    } finally {
      await page.close();
    }
  }

  private async ensureBrowser() {
    if (!this.browser) {
      this.logger.log('Launching browser...');
      this.browser = await chromium.launch({
        headless: true, // Configurable via env later
        args: ['--no-sandbox']
      });
    }
  }

  private async closeBrowser() {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
    }
  }
}
