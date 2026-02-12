import { NestFactory } from '@nestjs/core';
import { BrainServiceModule } from './brain-service.module';

async function bootstrap() {
  const app = await NestFactory.create(BrainServiceModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
