import {
  Injectable,
  OnModuleDestroy
} from '@nestjs/common';

import postgres from 'postgres';

import {
  drizzle
} from 'drizzle-orm/postgres-js';

@Injectable()
export class DbService
  implements OnModuleDestroy {

  private client = postgres(
    process.env.DATABASE_URL!
  );

  db = drizzle(this.client);

  async onModuleDestroy() {
    await this.client.end();
  }
}