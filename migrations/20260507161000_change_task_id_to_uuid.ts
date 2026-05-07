import { randomUUID } from 'node:crypto';
import type { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  const hasTaskTable = await knex.schema.hasTable('task');

  if (!hasTaskTable) {
    return;
  }

  const columns = await knex('task').columnInfo();

  if (columns.id?.type === 'varchar') {
    return;
  }

  await knex.schema.renameTable('task', 'task_old');

  await knex.schema.createTable('task', (table) => {
    table.string('id', 36).primary();
    table.string('name', 255).notNullable();
    table.decimal('price', 10, 2).notNullable();
    table.string('image', 500).nullable();
    table.integer('stock').notNullable().defaultTo(0);
  });

  const oldTasks = await knex('task_old').select('name', 'price', 'image', 'stock');

  if (oldTasks.length > 0) {
    await knex('task').insert(
      oldTasks.map((task) => ({
        id: randomUUID(),
        name: task.name,
        price: task.price,
        image: task.image,
        stock: task.stock,
      })),
    );
  }

  await knex.schema.dropTable('task_old');
}

export async function down(knex: Knex): Promise<void> {
  const hasTaskTable = await knex.schema.hasTable('task');

  if (!hasTaskTable) {
    return;
  }

  const columns = await knex('task').columnInfo();

  if (columns.id?.type !== 'varchar') {
    return;
  }

  await knex.schema.renameTable('task', 'task_uuid');

  await knex.schema.createTable('task', (table) => {
    table.increments('id').primary();
    table.string('name', 255).notNullable();
    table.decimal('price', 10, 2).notNullable();
    table.string('image', 500).nullable();
    table.integer('stock').notNullable().defaultTo(0);
  });

  const uuidTasks = await knex('task_uuid').select('name', 'price', 'image', 'stock');

  if (uuidTasks.length > 0) {
    await knex('task').insert(uuidTasks);
  }

  await knex.schema.dropTable('task_uuid');
}
