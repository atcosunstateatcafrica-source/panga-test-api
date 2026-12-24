import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

/** Lets a request through only with the right X-API-Key header. */
@Injectable()
export class ApiKeyGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const { headers } = context
      .switchToHttp()
      .getRequest<{ headers: Record<string, string | undefined> }>();

    if (headers['x-api-key'] !== process.env.API_KEY) {
      throw new UnauthorizedException('Missing or wrong API key');
    }
    return true;
  }
}
