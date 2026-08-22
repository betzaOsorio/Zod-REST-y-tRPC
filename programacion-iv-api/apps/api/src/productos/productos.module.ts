import {
  Module
} from '@nestjs/common';

import {
  CategoriesController
} from './productos.controller';

import {
  CategoriesService
} from './productos.service';

@Module({
  controllers: [
    CategoriesController
  ],

  providers: [
    CategoriesService
  ],

  exports: [
    CategoriesService
  ]
})
export class CategoriesModule {}