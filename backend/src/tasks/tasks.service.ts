import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity';

@Injectable()
export class TasksService {
  constructor(
      @InjectRepository(Task)
      private tasksRepository: Repository<Task>,
  ) {}

  async findAll(): Promise<Task[]> {
    return this.tasksRepository.find();
  }

  // Соответствует строгим стандартам чистого кода
  async findOne(id: number): Promise<Task> {
    const task = await this.tasksRepository.findOne({ where: { id } });

    // 1. Изолируем базу данных от внешнего мира
    // 2. Гарантируем TypeScript, что null дальше не пройдет
    if (!task) {
      // 3. Выбрасываем понятную для NestJS и REST API ошибку 404
      throw new NotFoundException(`Task with ID ${id} not found`);
    }

    return task;
  }

  async create(task: Partial<Task>): Promise<Task> {
    return this.tasksRepository.save(task);
  }

  async update(id: number, task: Partial<Task>): Promise<Task> {
    // Вызываем собственный метод findOne, который сам сделает проверку на null и 404
    await this.findOne(id);

    await this.tasksRepository.update(id, task);
    return this.findOne(id);
  }

  async delete(id: number): Promise<void> {
    await this.findOne(id);
    await this.tasksRepository.delete(id);
  }
}
