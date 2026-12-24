import {
  Controller,
  Get,
  NotFoundException,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiOperation, ApiSecurity } from '@nestjs/swagger';
import { ApiKeyGuard } from './api-key.guard.js';

// Made-up data. Never put real customer data in here.
const orders = [{ id: 1, productId: 2, quantity: 1 }];

@Controller('orders')
@UseGuards(ApiKeyGuard)
@ApiSecurity('apiKey')
export class OrdersController {
  @Get()
  @ApiOperation({ summary: 'All orders' })
  findAll() {
    return orders;
  }

  @Get(':id')
  @ApiOperation({ summary: 'One order' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    const order = orders.find((item) => item.id === id);
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    return order;
  }

  @Post()
  @ApiOperation({ summary: 'Pretends to create an order' })
  create() {
    return orders[0];
  }
}
