import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { OrdersController } from './orders.controller.js';

@Module({
  controllers: [AppController, OrdersController],
})
export class AppModule {}
