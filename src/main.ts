import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module.js';

if (!process.env.API_KEY) {
  throw new Error('Set API_KEY first');
}

const app = await NestFactory.create(AppModule);

const config = new DocumentBuilder()
  .setTitle('Panga demo API')
  .setVersion('1.0')
  .addApiKey({ type: 'apiKey', in: 'header', name: 'X-API-Key' }, 'apiKey')
  .build();
// The page is at /docs, and the file to import into panga at /openapi.json.
SwaggerModule.setup('docs', app, SwaggerModule.createDocument(app, config), {
  jsonDocumentUrl: 'openapi.json',
});

await app.listen(process.env.PORT ?? 4000);
