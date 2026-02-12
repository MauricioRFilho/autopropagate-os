import { NestFactory } from '@nestjs/core';
import { CreativeServiceModule } from './creative-service.module';

async function bootstrap() {
  const app = await NestFactory.create(CreativeServiceModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
