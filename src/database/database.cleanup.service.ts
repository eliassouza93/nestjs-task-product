import { Inject, Injectable, OnApplicationShutdown } from '@nestjs/common';
import type { Knex } from 'knex';
import { KNEX_CONNECTION } from './database.constants';

@Injectable()
export class DatabaseCleanupService implements OnApplicationShutdown {
  constructor(
    @Inject(KNEX_CONNECTION)
    private readonly knex: Knex | null,
  ) {}

  async onApplicationShutdown(): Promise<void> {
    if (this.knex) {
      await this.knex.destroy();
    }
  }
}
