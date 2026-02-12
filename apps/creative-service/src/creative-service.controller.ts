import { Controller, Get } from '@nestjs/common';
import { CreativeServiceService } from './creative-service.service';

@Controller()
export class CreativeServiceController {
  constructor(private readonly creativeServiceService: CreativeServiceService) {}

  @Get()
  getHello(): string {
    return this.creativeServiceService.getHello();
  }
}
