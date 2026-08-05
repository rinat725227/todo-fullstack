import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CORS — чтобы мобильное приложение могло стучаться к API
  app.enableCors({
    origin: '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  });

  // Глобальная валидация DTO через class-validator
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  // Swagger автодокументация — http://localhost:3000/api
  const config = new DocumentBuilder()
    .setTitle('TODO API')
    .setDescription('REST API для TODO приложения (NestJS + PostgreSQL + JWT)')
    .setVersion('1.0')
    .addBearerAuth()
    .addTag('auth', 'Регистрация и авторизация')
    .addTag('tasks', 'CRUD задач')
    .addTag('users', 'Пользователи')
    .addTag('health', 'Health-check')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  console.log(`🚀 Server running on http://localhost:${port}`);
  console.log(`📚 Swagger docs: http://localhost:${port}/api`);
}

bootstrap();
