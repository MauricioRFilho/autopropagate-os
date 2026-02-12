import { Controller, Get } from '@nestjs/common';
import { ScoutServiceService } from './scout-service.service';

@Controller()
export class ScoutServiceController {
  constructor(private readonly scoutServiceService: ScoutServiceService) {}

  @Get()
  getHello(): string {
    return this.scoutServiceService.getHello();
  }
}
