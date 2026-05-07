import type { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable('task', (table) => {
    table.string('id', 36).primary();
    table.string('name', 255).notNullable();
    table.decimal('price', 10, 2).notNullable();
    table.string('image', 500).nullable();
    table.integer('stock').notNullable().defaultTo(0);
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists('task');
}
