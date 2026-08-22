import { z } from 'zod';

export const createProductSchema = z.object({
  name: z.string().min(2, { message: 'El nombre debe tener al menos 2 caracteres' }),
  sku: z.string().min(3, { message: 'El SKU debe tener al menos 3 caracteres' }),
  price: z.number().positive({ message: 'El precio debe ser un número positivo' }),
  stock: z.number().int().min(0, { message: 'El stock no puede ser negativo' }),
});

export const updateProductSchema = createProductSchema.partial();

export const productPaginationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
});

export const productResponseSchema = createProductSchema.extend({
  id: z.string().uuid(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type CreateProductDto = z.infer<typeof createProductSchema>;
export type UpdateProductDto = z.infer<typeof updateProductSchema>;
export type ProductPaginationDto = z.infer<typeof productPaginationSchema>;
export type ProductResponse = z.infer<typeof productResponseSchema>;