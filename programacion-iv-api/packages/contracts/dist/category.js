"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.categoriesPageSchema = exports.listCategoriesSchema = exports.categorySchema = exports.updateCategorySchema = exports.createCategorySchema = void 0;
const zod_1 = require("zod");
const common_1 = require("./common");
const colorSchema = zod_1.z
    .string()
    .regex(/^#([0-9A-Fa-f]{6})$/, 'El color debe tener formato #RRGGBB');
exports.createCategorySchema = zod_1.z
    .object({
    name: zod_1.z
        .string()
        .trim()
        .min(3, 'El nombre debe tener mínimo 3 caracteres')
        .max(80, 'El nombre debe tener máximo 80 caracteres'),
    color: colorSchema,
    icon: zod_1.z
        .string()
        .trim()
        .max(50)
        .optional()
})
    .strict();
exports.updateCategorySchema = exports.createCategorySchema
    .partial()
    .strict();
exports.categorySchema = zod_1.z.object({
    id: zod_1.z.string().uuid(),
    nombre: zod_1.z.string(),
    color: colorSchema,
    icono: zod_1.z.string().nullable(),
    creadoEn: zod_1.z.string()
});
exports.listCategoriesSchema = zod_1.z.object({
    limite: zod_1.z.coerce
        .number()
        .int()
        .min(1)
        .max(100)
        .default(20),
    cursor: zod_1.z.string().optional(),
    buscar: zod_1.z
        .string()
        .trim()
        .optional(),
    orden: zod_1.z
        .enum(['reciente', 'nombre'])
        .default('reciente')
});
exports.categoriesPageSchema = (0, common_1.paginated)(exports.categorySchema);
