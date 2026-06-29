/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
  }),)
  await app.listen(process.env.PORT ?? 3000);
//  i used the bootstraap command to know this is main ts server
  console.log(
    `🚀 Server running on http://localhost:${process.env.PORT ?? 3000}`,
    'Bootstrap',
  );
}
bootstrap();
