import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async findAll(): Promise<User[]> {
    return this.usersRepository.find();
  }

  async findOne(id: number): Promise<User> {
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  async findByEmail(email: string): Promise<User> {
    const user = await this.usersRepository.findOne({ where: { email } });
    if (!user) {
      throw new NotFoundException(`User with email ${email} not found`);
    }
    return user;
  }

  async create(user: Partial<User>): Promise<User> {
    if (!user.password) {
      throw new Error('Password is required to create a user');
    }
    const hashedPassword = await bcrypt.hash(user.password, 10);
    return this.usersRepository.save({ ...user, password: hashedPassword });
  }

  async update(id: number, user: Partial<User>): Promise<User> {
    await this.findOne(id); // Проверяем существование пользователя перед обновлением

    if (user.password) {
      user.password = await bcrypt.hash(user.password, 10);
    }

    await this.usersRepository.update(id, user);
    return this.findOne(id);
  }

  async delete(id: number): Promise<void> {
    await this.findOne(id); // Гарантируем, что пользователь существует перед удалением
    await this.usersRepository.delete(id);
  }
}
