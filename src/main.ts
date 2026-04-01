import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = NestFactory.create(AppModule);

  // Enable CORS so React frontend can talk to the backend
  (await app).enableCors({ origin: 'http://localhost:3001' });

  // Enable global validation using class-validator
  (await app).useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  await (await app).listen(3000);
}
bootstrap();