import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Task } from './task.entity';

@Injectable()
export class TasksService {

    constructor(
        @InjectRepository(Task)
        private taskRepository: Repository<Task>,
    ) {}

    // GET: Get all tasks
    async findAll(): Promise<Task[]> {
        return this.taskRepository.find();
    }

    // POST: Create a task
    async create(taskData: Partial<Task>): Promise<Task> {
        const task = this.taskRepository.create(taskData);
        return this.taskRepository.save(task);
    }

    // PUT: Update a task
    async update(id: number, taskData: Partial<Task>): Promise<Task> {

        const task = await this.taskRepository.findOneBy({ id });

        if (!task) {
            throw new NotFoundException(`Task with ID ${id} not found`);
        }

        Object.assign(task, taskData);

        return this.taskRepository.save(task);
    }

    // DELETE: Delete a task
    async remove(id: number): Promise<{ message: string }> {

        const task = await this.taskRepository.findOneBy({ id });

        if (!task) {
            throw new NotFoundException(`Task with ID ${id} not found`);
        }

        await this.taskRepository.remove(task);

        return { message: 'Task deleted successfully' };
    }
}