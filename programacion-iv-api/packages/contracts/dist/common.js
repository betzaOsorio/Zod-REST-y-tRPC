"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paginated = void 0;
const zod_1 = require("zod");
const paginated = (item) => zod_1.z.object({
    datos: zod_1.z.array(item),
    siguiente: zod_1.z.string().nullable(),
    total: zod_1.z.number().int()
});
exports.paginated = paginated;
