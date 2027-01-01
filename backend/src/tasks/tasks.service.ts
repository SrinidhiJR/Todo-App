import {
    Injectable,
    NotFoundException,
    InternalServerErrorException,
    HttpException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Task } from './task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
    constructor(
        @InjectRepository(Task)
        private readonly taskRepository: Repository<Task>,
    ) {}

    // Handle database errors
    private handleDatabaseError(error: unknown): never {
        if (error instanceof HttpException) {
            throw error;
        }

        throw new InternalServerErrorException(
            'Something went wrong while processing your request.',
        );
    }

    // Get all tasks
    async findAll(): Promise<Task[]> {
        try {
            return await this.taskRepository.find();
        } catch (error) {
            this.handleDatabaseError(error);
        }
    }

    // Create a task
    async create(createTaskDto: CreateTaskDto): Promise<Task> {
        try {
            const task = this.taskRepository.create(createTaskDto);

            return await this.taskRepository.save(task);
        } catch (error) {
            this.handleDatabaseError(error);
        }
    }

    // Update a task
    async update(
        id: number,
        updateTaskDto: UpdateTaskDto,
    ): Promise<Task> {
        try {
            const task = await this.taskRepository.findOneBy({ id });

            if (!task) {
                throw new NotFoundException(
                    `Task with ID ${id} not found`,
                );
            }

            Object.assign(task, updateTaskDto);

            return await this.taskRepository.save(task);
        } catch (error) {
            this.handleDatabaseError(error);
        }
    }

    // Delete a task
    async remove(id: number) {
        try {
            const task = await this.taskRepository.findOneBy({ id });

            if (!task) {
                throw new NotFoundException(
                    `Task with ID ${id} not found`,
                );
            }

            await this.taskRepository.remove(task);

            return {
                message: `Task with ID ${id} deleted successfully`,
            };
        } catch (error) {
            this.handleDatabaseError(error);
        }
    }
}
