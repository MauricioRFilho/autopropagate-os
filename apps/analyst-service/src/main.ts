import { NestFactory } from '@nestjs/core';
import { AnalystServiceModule } from './analyst-service.module';

async function bootstrap() {
  const app = await NestFactory.create(AnalystServiceModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
