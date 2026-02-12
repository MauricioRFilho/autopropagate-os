import { Controller, Get } from '@nestjs/common';
import { DispatcherServiceService } from './dispatcher-service.service';

@Controller()
export class DispatcherServiceController {
  constructor(private readonly dispatcherServiceService: DispatcherServiceService) {}

  @Get()
  getHello(): string {
    return this.dispatcherServiceService.getHello();
  }
}
