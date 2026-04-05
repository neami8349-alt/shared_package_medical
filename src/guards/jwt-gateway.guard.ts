import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';
import * as jwt from 'jsonwebtoken';
import * as fs from 'fs';

@Injectable()
export class JwtGatewayGuard implements CanActivate {
  private publicKey: string;

  constructor(
    private configService: ConfigService,
    private reflector: Reflector,
  ) {
    const keyPath = this.configService.get<string>('JWT_PUBLIC_KEY_PATH');
    if (!keyPath) throw new Error('JWT_PUBLIC_KEY_PATH is not defined');
    this.publicKey = fs.readFileSync(keyPath, 'utf8');
  }

  canActivate(context: ExecutionContext): boolean {
    // Support @Public() decorator
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) return true;

    const request = context.switchToHttp().getRequest();
    const token = this.extractToken(request);
    if (!token) throw new UnauthorizedException('Token manquant');

    try {
      const payload = jwt.verify(token, this.publicKey, {
        algorithms: ['RS256'],
      }) as any;

      request.user = {
        sub: payload.sub,
        username: payload.username,
        email: payload.email,
        sessionId: payload.sessionId,
        role: payload.role ?? null,
        assignedId: payload.assignedId ?? null,
        scope: payload.scope ?? null,
        scopeId: payload.scopeId ?? null,
      };

      return true;
    } catch {
      throw new UnauthorizedException('Token invalide ou expiré');
    }
  }

  private extractToken(request: any): string | null {
    const authHeader = request.headers['authorization'];
    if (authHeader?.startsWith('Bearer ')) return authHeader.slice(7);
    return null;
  }
}