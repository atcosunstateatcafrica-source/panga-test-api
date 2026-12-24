import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { MistakesController } from './mistakes.controller.js';
import { OrdersController } from './orders.controller.js';

@Module({
  controllers: [AppController, OrdersController, MistakesController],
})
export class AppModule {}
