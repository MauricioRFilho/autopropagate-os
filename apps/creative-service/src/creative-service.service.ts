import { Injectable } from '@nestjs/common';

@Injectable()
export class CreativeServiceService {
  getHello(): string {
    return 'Hello World!';
  }
}
