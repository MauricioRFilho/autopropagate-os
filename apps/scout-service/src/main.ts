import { NestFactory } from '@nestjs/core';
import { ScoutServiceModule } from './scout-service.module';

async function bootstrap() {
  const app = await NestFactory.create(ScoutServiceModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
