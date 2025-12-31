/*  eslint-disable */
import { Body, Controller, Delete, Get, HttpCode, NotFoundException, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from 'src/dto/createtask.dto';
import { UpdateTaskDto } from 'src/dto/updatetask.dto';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  @HttpCode(200)
  async getAllTask() {
   return this.tasksService.getAllTask();
  }

  @Post()
  @HttpCode(201)
  async createTask(@Body() data: CreateTaskDto) {
   return this.tasksService.createTask(data);
  }

  @Get(':id')
  @HttpCode(200)
  async getTaskById(@Param('id', ParseIntPipe) id:number) {
    return this.tasksService.getTaskById(id)
  }

  @Patch(':id')
  @HttpCode(200)
  async updateTask(@Param('id', ParseIntPipe) id:number,
  @Body() data:UpdateTaskDto ) {
    try{
      return await this.tasksService.updateTask(id,data)
    } catch (error) {
      throw new NotFoundException(" Task does not found")
    }
  }

  @Delete(':id')
  @HttpCode(200)
  async deleteTask(@Param('id', ParseIntPipe) id:number) {
    try {
      return await this.tasksService.deleteTask(id)
    }
    catch (error) {
      throw new NotFoundException("Task does not found")
    }
  }
}
