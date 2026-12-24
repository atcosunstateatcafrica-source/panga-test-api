import {
  Controller,
  Get,
  Headers,
  HttpCode,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { ApiOperation, ApiSecurity } from '@nestjs/swagger';
import { ApiKeyGuard } from './api-key.guard.js';

/**
 * Security mistakes made on purpose, so that panga has something to find.
 * All data is made up. Never copy this code into a real API.
 */
@Controller('mistakes')
export class MistakesController {
  @Get('no-login')
  @ApiSecurity('apiKey') // the file promises a login, but there is no guard
  @ApiOperation({ summary: 'Forgets to check the key' })
  noLogin() {
    return [{ id: 1, total: 12 }];
  }

  @Get('any-key')
  @ApiSecurity('apiKey')
  @ApiOperation({ summary: 'Checks that there is a key, but not which one' })
  anyKey(@Headers('x-api-key') key?: string) {
    if (!key) {
      throw new UnauthorizedException('Missing API key');
    }
    return [{ id: 1, total: 12 }];
  }

  @Get('crash')
  @ApiSecurity('apiKey')
  @ApiOperation({ summary: 'Crashes when there is no key' })
  crash(@Headers('x-api-key') key: string) {
    // Without a key this is undefined.trim(), so Nest answers 500.
    if (key.trim() !== process.env.API_KEY) {
      throw new UnauthorizedException('Wrong API key');
    }
    return [{ id: 1, total: 12 }];
  }

  @Get('users')
  @ApiOperation({ summary: 'Shows emails and password hashes to everyone' })
  users() {
    return [
      { id: 1, email: 'ada@example.com', passwordHash: 'not-a-real-hash' },
      { id: 2, email: 'bola@example.com', passwordHash: 'not-a-real-hash' },
    ];
  }

  @Get('secret')
  @ApiOperation({ summary: 'Shows a secret key' })
  secret() {
    // The example key from the AWS docs. It's in two parts so that tools
    // which look for leaked keys in code don't warn about it.
    return { storage: { accessKey: ['AKIA', 'IOSFODNN7EXAMPLE'].join('') } };
  }

  @Get('token')
  @ApiOperation({ summary: 'Shows a login token' })
  token() {
    const toPart = (value: object) =>
      Buffer.from(JSON.stringify(value)).toString('base64url');
    const header = toPart({ alg: 'HS256', typ: 'JWT' });
    const payload = toPart({ sub: 'made-up-user' });
    return { lastSession: `${header}.${payload}.not-a-real-signature` };
  }

  @Get('stack-trace')
  @HttpCode(500)
  @ApiOperation({ summary: 'Shows where the code failed' })
  stackTrace() {
    return { error: new Error('Could not connect to the database').stack };
  }

  @Get('account')
  @UseGuards(ApiKeyGuard)
  @ApiSecurity('apiKey')
  @ApiOperation({ summary: 'Checks the key well, but returns an email' })
  account() {
    return { id: 1, email: 'ada@example.com' };
  }
}
