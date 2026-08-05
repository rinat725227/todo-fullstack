import {
  Injectable,
  UnauthorizedException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcryptjs';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    let user;
    try {
      user = await this.usersService.findByEmail(email);
    } catch {
      throw new UnauthorizedException('Пользователь с таким email не найден');
    }
    if (!user) {
      throw new UnauthorizedException('Пользователь с таким email не найден');
    }
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      throw new UnauthorizedException('Неверный пароль');
    }
    const { password: _pw, ...result } = user;
    return result;
  }

  async login(user: any) {
    const payload = { email: user.email, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
      },
    };
  }

  async register(dto: RegisterDto) {
    // Проверяем что email не занят
    try {
      const existing = await this.usersService.findByEmail(dto.email);
      if (existing) {
        throw new ConflictException('Пользователь с таким email уже зарегистрирован');
      }
    } catch (err: any) {
      // Если это наша ConflictException — пробрасываем дальше
      if (err instanceof ConflictException) throw err;
      // Если NotFoundException — значит email свободен, продолжаем
    }

    try {
      const created = await this.usersService.create(dto);
      const payload = { email: created.email, sub: created.id };
      return {
        access_token: this.jwtService.sign(payload),
        user: {
          id: created.id,
          username: created.username,
          email: created.email,
        },
      };
    } catch (err: any) {
      // Ловим ошибку unique constraint от базы (на случай race condition)
      if (err?.code === '23505' || err?.message?.includes('duplicate')) {
        throw new ConflictException('Пользователь с таким email уже зарегистрирован');
      }
      throw new BadRequestException('Не удалось создать пользователя');
    }
  }
}
