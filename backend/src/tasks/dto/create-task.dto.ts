import { ApiProperty } from '@nestjs/swagger';
import {
  ArrayMaxSize,
  IsArray,
  IsBoolean,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class SubtaskDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty({ message: 'Название подзадачи не может быть пустым' })
  @MaxLength(200)
  id: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  title: string;

  @ApiProperty()
  @IsBoolean()
  completed: boolean;
}

export class CreateTaskDto {
  @ApiProperty({ example: 'Купить хлеб' })
  @IsString({ message: 'Название должно быть строкой' })
  @IsNotEmpty({ message: 'Введите название задачи' })
  @MaxLength(200, { message: 'Название слишком длинное (максимум 200 символов)' })
  title: string;

  @ApiProperty({ required: false })
  @IsBoolean()
  @IsOptional()
  completed?: boolean;

  @ApiProperty({ enum: ['low', 'medium', 'high'], required: false, default: 'medium' })
  @IsIn(['low', 'medium', 'high'], { message: 'Приоритет должен быть low/medium/high' })
  @IsOptional()
  priority?: 'low' | 'medium' | 'high';

  @ApiProperty({ minimum: 1, maximum: 5, required: false, default: 1 })
  @IsInt()
  @Min(1)
  @Max(5)
  @IsOptional()
  difficulty?: number;

  @ApiProperty({ minimum: 0, maximum: 100, required: false, default: 0 })
  @IsInt()
  @Min(0)
  @Max(100)
  @IsOptional()
  progress?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  description?: string;

  @ApiProperty({ type: [SubtaskDto], required: false })
  @IsArray()
  @ArrayMaxSize(50)
  @ValidateNested({ each: true })
  @Type(() => SubtaskDto)
  @IsOptional()
  subtasks?: SubtaskDto[];
}
