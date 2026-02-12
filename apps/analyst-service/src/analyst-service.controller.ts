import { Controller, Get } from '@nestjs/common';
import { AnalystServiceService } from './analyst-service.service';

@Controller()
export class AnalystServiceController {
  constructor(private readonly analystServiceService: AnalystServiceService) {}

  @Get()
  getHello(): string {
    return this.analystServiceService.getHello();
  }
}
