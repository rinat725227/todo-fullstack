import {
  Controller,
  Post,
  Body,
  UseGuards,
  Get,
  Patch,
  Request,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './local-auth.guard';
import { JwtAuthGuard } from './jwt-auth.guard';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import * as requestWithUserInterface from './interfaces/request-with-user.interface';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
    private usersService: UsersService,
  ) {}

  @Post('login')
  @UseGuards(LocalAuthGuard)
  @ApiOperation({ summary: 'Логин — возвращает JWT + данные пользователя' })
  async login(@Body() _dto: LoginDto, @Request() req: any) {
    return this.authService.login(req.user);
  }

  @Post('register')
  @ApiOperation({ summary: 'Регистрация — возвращает JWT + данные пользователя' })
  async register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Получить профиль текущего пользователя' })
  async getProfile(@Request() req: requestWithUserInterface.RequestWithUser) {
    const user = await this.usersService.findOne(req.user.userId);
    const { password: _pw, ...result } = user;
    return result;
  }

  @Patch('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Обновить свой профиль (username)' })
  async updateMe(
    @Request() req: requestWithUserInterface.RequestWithUser,
    @Body() dto: UpdateProfileDto,
  ) {
    const updated = await this.usersService.update(req.user.userId, dto);
    const { password: _pw, ...result } = updated;
    return result;
  }
}
