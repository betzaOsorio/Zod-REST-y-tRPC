import {
  Module
} from '@nestjs/common';

import { DbModule }
  from './db/db.module';

import { CategoriesModule }
  from './productos/productos.module';

@Module({

  imports: [
    DbModule,
    CategoriesModule
  ]

})
export class AppModule {}