import { setTimeout as sleep } from 'node:timers/promises';
import {
  Controller,
  Get,
  Header,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { ApiExcludeEndpoint, ApiOperation } from '@nestjs/swagger';

@Controller()
export class AppController {
  @Get()
  @ApiExcludeEndpoint()
  home() {
    return { message: 'Panga demo API' };
  }

  /** Proves to panga that you own this host. */
  @Get('.well-known/panga-verification.txt')
  @Header('Content-Type', 'text/plain')
  @ApiExcludeEndpoint()
  verification() {
    const code = process.env.PANGA_CODE;
    if (!code) {
      throw new NotFoundException('Set PANGA_CODE first');
    }
    return code;
  }

  @Get('products')
  @ApiOperation({ summary: 'Open to everyone' })
  products() {
    return [
      { id: 1, name: 'Mug', price: 12 },
      { id: 2, name: 'T-shirt', price: 25 },
    ];
  }

  @Get('reports')
  @ApiOperation({ summary: 'Always fails' })
  reports() {
    throw new InternalServerErrorException('Something went wrong');
  }

  @Get('slow')
  @ApiOperation({ summary: 'Takes 2 seconds' })
  async slow() {
    await sleep(2000);
    return { message: 'Sorry for the wait' };
  }
}
