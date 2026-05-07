import { Provider } from '@nestjs/common';
import knex from 'knex';
import { databaseConfig } from './database.config';
import { KNEX_CONNECTION } from './database.constants';

export const DatabaseProvider: Provider = {
  provide: KNEX_CONNECTION,
  useFactory: () => knex(databaseConfig),
};
