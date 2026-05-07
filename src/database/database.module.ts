import { Global, Module } from '@nestjs/common';
import { DatabaseCleanupService } from './database.cleanup.service';
import { DatabaseProvider } from './database.provider';

@Global()
@Module({
  providers: [DatabaseProvider, DatabaseCleanupService],
  exports: [DatabaseProvider],
})
export class DatabaseModule {}
