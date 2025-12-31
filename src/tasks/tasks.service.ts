/*  eslint-disable */
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Task } from '@prisma/client';
import { UpdateTaskDto } from 'src/dto/updatetask.dto';
import { CreateTaskDto } from 'src/dto/createtask.dto';

@Injectable()
export class TasksService {
  constructor(private prisma: PrismaService) {}

  async getAllTask(): Promise<Task[]> {
    return this.prisma.task.findMany()
  }

    async getTaskById(id: number): Promise<Task> {
      const task = await this.prisma.task.findUnique({
      where: {id}
    });

    if (!task) {
      throw new NotFoundException(`Task with ID:${id} not found`);
    }

    return task;
  }

  async createTask(data: CreateTaskDto):Promise<Task>{
    return this.prisma.task.create({
      data:{title: data.title,
        description: data.description
      }
    })
  }

  async updateTask(id:number, data:UpdateTaskDto): Promise<Task> {
    const task = await this.prisma.task.update({
      where: {id},
      data
  });

  return task
  }

  async deleteTask(id:number): Promise<Task> {
    return this.prisma.task.delete({
      where: {id}
    })
  }
}
