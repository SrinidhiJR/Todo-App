import {
    Controller,
    Get,
    Post,
    Put,
    Delete,
    Body,
    Param,
    ParseIntPipe,
} from '@nestjs/common';

import { TasksService } from './tasks.service';
import { Task } from './task.entity';

@Controller('tasks')
export class TasksController {

    constructor(private tasksService: TasksService) {}

    // GET /tasks
    @Get()
    findAll(): Promise<Task[]> {
        return this.tasksService.findAll();
    }

    // POST /tasks
    @Post()
    create(@Body() taskData: Partial<Task>): Promise<Task> {
        return this.tasksService.create(taskData);
    }

    // PUT /tasks/:id
    @Put(':id')
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() taskData: Partial<Task>,
    ): Promise<Task> {
        return this.tasksService.update(id, taskData);
    }

    // DELETE /tasks/:id
    @Delete(':id')
    remove(
        @Param('id', ParseIntPipe) id: number,
    ): Promise<{ message: string }> {
        return this.tasksService.remove(id);
    }
}