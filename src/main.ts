import type { ServerResponse } from 'node:http';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module.js';

if (!process.env.API_KEY) {
  throw new Error('Set API_KEY first');
}

const app = await NestFactory.create<NestExpressApplication>(AppModule);

app.disable('x-powered-by');
app.use((_req: unknown, res: ServerResponse, next: () => void) => {
  res.setHeader('Strict-Transport-Security', 'max-age=31536000');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  next();
});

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
