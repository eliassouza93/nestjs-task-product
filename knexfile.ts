import 'dotenv/config';
import type { Knex } from 'knex';
import { databaseConfig } from './src/database/database.config';

const config: Record<string, Knex.Config> = {
  development: databaseConfig,
};

export default config;
