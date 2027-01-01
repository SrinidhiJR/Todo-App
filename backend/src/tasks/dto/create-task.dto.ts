import { Transform } from 'class-transformer';
import {
    IsDateString,
    IsIn,
    IsNotEmpty,
    IsOptional,
    IsString,
    MaxLength,
} from 'class-validator';

export class CreateTaskDto {
    @Transform(({ value }) =>
        typeof value === 'string' ? value.trim() : value
    )
    @IsString()
    @IsNotEmpty({ message: 'Task title is required' })
    @MaxLength(100)
    title: string;

    @IsOptional()
    @IsIn(['High', 'Medium', 'Low'])
    priority?: string;

    @IsOptional()
    @IsIn(['Pending', 'In Progress', 'Completed'])
    status?: string;

    @IsOptional()
    @IsDateString()
    dueDate?: string | null;

    @IsOptional()
    @IsIn(['Study', 'Work', 'Personal', 'Other'])
    category?: string;
}