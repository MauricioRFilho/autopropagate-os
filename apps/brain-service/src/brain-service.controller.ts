import { Controller, Get } from '@nestjs/common';
import { BrainServiceService } from './brain-service.service';

@Controller()
export class BrainServiceController {
  constructor(private readonly brainServiceService: BrainServiceService) {}

  @Get()
  getHello(): string {
    return this.brainServiceService.getHello();
  }
}
