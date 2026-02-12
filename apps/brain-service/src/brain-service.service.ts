import { Injectable } from '@nestjs/common';

@Injectable()
export class BrainServiceService {
  getHello(): string {
    return 'Hello World!';
  }
}
