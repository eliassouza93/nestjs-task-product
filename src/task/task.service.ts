import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { Knex } from 'knex';
import { randomUUID } from 'node:crypto';
import { KNEX_CONNECTION } from '../database/database.constants';
import { CreateTaskDto, UpdateTaskDto } from './types/task.dto';
import { Task } from './types/task.types';

@Injectable()
export class TaskService {
  private readonly tableName = 'task';

  constructor(
    @Inject(KNEX_CONNECTION)
    private readonly knex: Knex,
  ) {}

  async findAll(): Promise<Task[]> {
    const allTask = await this.knex<Task>(this.tableName)
      .select('*')
      .orderBy('id', 'asc');

    if (allTask.length === 0) {
      throw new NotFoundException('sem tarefas para exibir');
    }

    return allTask;
  }

  async findById(id: string): Promise<Task> {
    const task = await this.knex<Task>(this.tableName).where({ id }).first();

    if (!task) {
      throw new NotFoundException(`task ${id} not found`);
    }
    if (task.stock <= 0) {
      throw new NotFoundException('produto sem estoque disponivel');
    }

    return task;
  }

  async update(id: string, data: UpdateTaskDto): Promise<Task> {
    const task = await this.knex<Task>(this.tableName).where({ id }).first();

    if (!task) {
      throw new NotFoundException('tarefa não encontrada');
    }

    const payload: Partial<Task> = {};

    if (data.name !== undefined) payload.name = data.name;
    if (data.price !== undefined) payload.price = data.price.toFixed(2);
    if (data.image !== undefined) payload.image = data.image;
    if (data.stock !== undefined) payload.stock = data.stock;

    await this.knex<Task>(this.tableName).where({ id }).update(payload);

    const updatedTask = await this.knex<Task>(this.tableName)
      .where({ id })
      .first();

    return updatedTask!;
  }

  async create(data: CreateTaskDto): Promise<Task> {
    const id = randomUUID();

    const [task] = await this.knex<Task>(this.tableName)
      .insert({
        id,
        name: data.name,
        price: data.price.toFixed(2),
        image: data.image ?? null,
        stock: data.stock,
      })
      .returning('*');

    return task;
  }

  async delete(id: string): Promise<void> {
    const deletedRows = await this.knex<Task>(this.tableName)
      .where({ id })
      .del();

    if (!deletedRows) {
      throw new NotFoundException(`task ${id} not found`);
    }
  }
}
