import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.set('query parser', 'extended');
  app.useGlobalPipes( new ValidationPipe({
    whitelist: true,
    forbidUnknownValues: true,
  }));

  await app.listen(3000, () => {
    console.log('Server is running on port 3000');
  });
}
bootstrap();