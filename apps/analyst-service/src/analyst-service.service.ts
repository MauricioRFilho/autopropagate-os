import { Injectable } from '@nestjs/common';

@Injectable()
export class AnalystServiceService {
  getHello(): string {
    return 'Hello World!';
  }
}
