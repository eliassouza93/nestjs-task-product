import type { Knex } from 'knex';

export const databaseConfig: Knex.Config = {
  client: 'sqlite3',
  connection: {
    filename: process.env.DB_FILENAME ?? './data/database.sqlite3',
  },
  useNullAsDefault: true,
  migrations: {
    directory: './migrations',
    extension: 'ts',
  },
};
