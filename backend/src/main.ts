import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

// Глобальная отладочная обработка необработанных ошибок — поможет собрать логи при падениях
process.on('unhandledRejection', (reason, promise) => {
  // eslint-disable-next-line no-console
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});
process.on('uncaughtException', (err) => {
  // eslint-disable-next-line no-console
  console.error('Uncaught Exception thrown:', err);
  // Эксплицитно выйдем с кодом 1 — платформа покажет ошибку
  process.exit(1);
});
process.on('SIGINT', () => {
  // eslint-disable-next-line no-console
  console.log('SIGINT received — exiting');
  process.exit(0);
});
process.on('SIGTERM', () => {
  // eslint-disable-next-line no-console
  console.log('SIGTERM received — exiting');
  process.exit(0);
});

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
bootstrap().catch((err) => {
  // eslint-disable-next-line no-console
  console.error('Bootstrap failed with error:', err);
  process.exit(1);
});
