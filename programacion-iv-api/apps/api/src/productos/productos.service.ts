import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import {
  and,
  asc,
  desc,
  eq,
  gt,
  ilike,
} from 'drizzle-orm';

import { DbService } from '../db/db.service';

import {
  categories,
} from '../db/schema';

import type {
  CreateCategory,
  UpdateCategory,
  ListCategories,
} from '@programacion/contracts';

@Injectable()
export class CategoriesService {

  constructor(
    private readonly db: DbService,
  ) {}

  async listar(
    query: ListCategories,
  ) {

    const {
      limite,
      cursor,
      buscar,
      orden,
    } = query;

    const filtros = [];

    if (buscar) {

      filtros.push(
        ilike(
          categories.name,
          `%${buscar}%`,
        ),
      );

    }

    if (cursor) {

      filtros.push(
        gt(
          categories.id,
          cursor,
        ),
      );

    }

    const rows =
      await this.db.db
        .select()
        .from(categories)
        .where(
          filtros.length
            ? and(...filtros)
            : undefined,
        )
        .orderBy(
          orden === 'nombre'
            ? asc(categories.name)
            : desc(categories.createdAt),
        )
        .limit(limite + 1);

    const hayMas =
      rows.length > limite;

    const datos =
      rows.slice(0, limite);

    const siguiente =
      hayMas
        ? datos[datos.length - 1].id
        : null;

    const totalResult =
      await this.db.db
        .select()
        .from(categories);

    return {
      datos: datos.map(this.toContract),
      siguiente,
      total: totalResult.length,
    };
  }

  async crear(
    dto: CreateCategory,
  ) {

    const existente =
      await this.db.db
        .select()
        .from(categories)
        .where(
          eq(
            categories.name,
            dto.name,
          ),
        );

    if (existente.length > 0) {

      throw new ConflictException(
        'Ese nombre ya existe',
      );

    }

    const [category] =
      await this.db.db
        .insert(categories)
        .values({
          name: dto.name,
          color: dto.color,
          icon: dto.icon,
        })
        .returning();

    return this.toContract(category);
  }

  async buscar(id: string) {

    const [category] =
      await this.db.db
        .select()
        .from(categories)
        .where(eq(categories.id, id));

    if (!category) {

      throw new NotFoundException(
        `Categoría ${id} no existe`,
      );

    }

    return this.toContract(category);
  }

  async actualizar(
    id: string,
    dto: UpdateCategory,
  ) {

    const [category] =
      await this.db.db
        .update(categories)
        .set({
          ...dto,
          updatedAt: new Date(),
        })
        .where(
          eq(
            categories.id,
            id,
          ),
        )
        .returning();

    if (!category) {

      throw new NotFoundException(
        `Categoría ${id} no existe`,
      );

    }

    return this.toContract(category);
  }

  async borrar(id: string) {

    const [deleted] =
      await this.db.db
        .delete(categories)
        .where(
          eq(
            categories.id,
            id,
          ),
        )
        .returning();

    if (!deleted) {

      throw new NotFoundException(
        `Categoría ${id} no existe`,
      );

    }
  }

  private toContract(category: any) {

    return {

      id: category.id,

      nombre: category.name,

      color: category.color,

      icono: category.icon,

      creadoEn:
        category.createdAt.toISOString(),

    };
  }
}