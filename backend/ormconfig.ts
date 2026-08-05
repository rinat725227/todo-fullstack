import { TypeOrmModuleOptions } from '@nestjs/typeorm';

// Use environment variables in production (Railway) and sensible defaults for local dev
const DB_HOST = process.env.DATABASE_HOST || 'localhost';
const DB_PORT = process.env.DATABASE_PORT ? parseInt(process.env.DATABASE_PORT, 10) : 5432;
const DB_USER = process.env.DATABASE_USER || process.env.DB_USERNAME || 'postgres';
const DB_PASS = process.env.DATABASE_PASSWORD || process.env.DB_PASSWORD || 'postgres';
const DB_NAME = process.env.DATABASE_NAME || process.env.DB_DATABASE || 'todo_db';

export const typeOrmConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: DB_HOST,
  port: DB_PORT,
  username: DB_USER,
  password: DB_PASS,
  database: DB_NAME,
  entities: [__dirname + '/**/*.entity{.ts,.js}'],
  synchronize: process.env.TYPEORM_SYNCHRONIZE === 'true' ? true : false,
  // Retry DB connection a few times (helps transient network issues on cloud providers)
  retryAttempts: process.env.TYPEORM_RETRY_ATTEMPTS ? parseInt(process.env.TYPEORM_RETRY_ATTEMPTS, 10) : 5,
  retryDelay: process.env.TYPEORM_RETRY_DELAY ? parseInt(process.env.TYPEORM_RETRY_DELAY, 10) : 3000,
  keepConnectionAlive: true,
};