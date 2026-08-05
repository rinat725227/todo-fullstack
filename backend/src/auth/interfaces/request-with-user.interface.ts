import { Request } from 'express';

// Поля, которые JwtStrategy.validate() возвращает в req.user
export interface RequestWithUser extends Request {
  user: {
    userId: number;
    email: string;
  };
}
