import { Injectable } from '@nestjs/common';

@Injectable()
export class ScoutServiceService {
  getHello(): string {
    return 'Hello World!';
  }
}
