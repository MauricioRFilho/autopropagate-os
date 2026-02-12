import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class PromptService {
  private readonly logger = new Logger(PromptService.name);

  private templates: Map<string, string> = new Map([
    ['viral-script', `
      Role: Social Media Expert
      Platform: {{platform}}
      Goal: Viral Video Script ({{video_length}}s)
      Product: {{product_name}}
      Vibe: {{vibe}}
      
      Context: {{context}}
      
      Generate a script with 3 scenes.
    `],
    ['caption', `
      Platform: {{platform}}
      Product: {{product_name}}
      
      Write a caption with high conversion rate.
    `]
  ]);

  getTemplate(key: string, variables: Record<string, string>): string {
    this.logger.log(`Retrieving template ${key}`);
    const template = this.templates.get(key);
    if (!template) {
      throw new Error(`Template ${key} not found`);
    }

    return this.hydrate(template, variables);
  }

  private hydrate(template: string, variables: Record<string, string>): string {
    let hydrated = template;
    for (const [key, value] of Object.entries(variables)) {
      hydrated = hydrated.replace(new RegExp(`{{${key}}}`, 'g'), value);
    }
    return hydrated;
  }
}
