import { Injectable } from '@nestjs/common';

@Injectable()
export class DispatcherServiceService {
  getHello(): string {
    return 'Hello World!';
  }
}
