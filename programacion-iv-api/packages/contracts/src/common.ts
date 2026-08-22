import { z } from 'zod';

export const paginated = <T extends z.ZodTypeAny>(
  item: T
) =>
  z.object({
    datos: z.array(item),
    siguiente: z.string().nullable(),
    total: z.number().int()
  });