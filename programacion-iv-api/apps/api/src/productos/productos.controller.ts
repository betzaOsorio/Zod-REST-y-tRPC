import { Controller, Get, Post, Put, Delete, Body, Param, Query, UsePipes, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ProductsService } from './products.service';
import { ZodValidationPipe } from '../common/zod.pipe';
import { 
  createProductSchema, 
  updateProductSchema, 
  productPaginationSchema,
  CreateProductDto, 
  UpdateProductDto, 
  ProductPaginationDto 
} from '@project/contracts';

@ApiTags('products')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  // 1. POST - Crear producto (201 Created)
  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Crear un nuevo producto' })
  @ApiResponse({ status: 201, description: 'Producto creado exitosamente' })
  @ApiResponse({ status: 400, description: 'Error de validación (Zod)' })
  async create(@Body(new ZodValidationPipe(createProductSchema)) createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }

  // 2. GET - Listar con paginación (200 OK)
  @Get()
  @ApiOperation({ summary: 'Obtener lista de productos paginada' })
  @ApiResponse({ status: 200, description: 'Lista paginada de productos' })
  async findAll(@Query(new ZodValidationPipe(productPaginationSchema)) query: ProductPaginationDto) {
    return this.productsService.findAll(query.page, query.limit);
  }

  // 3. GET :id - Obtener detalle (200 OK)
  @Get(':id')
  @ApiOperation({ summary: 'Obtener un producto por ID' })
  @ApiResponse({ status: 200, description: 'Detalle del producto' })
  @ApiResponse({ status: 404, description: 'Producto no encontrado' })
  async findOne(@Param('id') id: string) {
    return this.productsService.findOne(id);
  }

  // 4. PUT :id - Actualizar producto (200 OK)
  @Put(':id')
  @ApiOperation({ summary: 'Actualizar un producto existente' })
  @ApiResponse({ status: 200, description: 'Producto actualizado' })
  @ApiResponse({ status: 400, description: 'Error de validación (Zod)' })
  async update(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(updateProductSchema)) updateProductDto: UpdateProductDto,
  ) {
    return this.productsService.update(id, updateProductDto);
  }

  // 5. DELETE :id - Eliminar producto (204 No Content)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar un producto' })
  @ApiResponse({ status: 204, description: 'Producto eliminado' })
  async remove(@Param('id') id: string) {
    await this.productsService.remove(id);
  }
}