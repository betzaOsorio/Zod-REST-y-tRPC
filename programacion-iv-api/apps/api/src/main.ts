import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import * as fs from 'fs';
import * as path from 'path';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Configuración de OpenAPI / Swagger
  const config = new DocumentBuilder()
    .setTitle('API de Gestión de Productos')
    .setDescription('Especificación REST y tRPC con validaciones Zod')
    .setVersion('1.0')
    .addTag('products')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  // Montar Swagger UI en /docs
  SwaggerModule.setup('docs', app, document);

  // Exportar openapi.json a disco
  const outputPath = path.resolve(process.cwd(), 'openapi.json');
  fs.writeFileSync(outputPath, JSON.stringify(document, null, 2));

  await app.listen(3000);
}
bootstrap();