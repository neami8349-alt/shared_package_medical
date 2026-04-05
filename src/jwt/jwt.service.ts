import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { readFileSync } from 'fs';
import { ConfigService } from '@nestjs/config';

export interface JwtPayload {
  sub: string;
  username: string;
  email: string;
  sessionId: string;
  role: string | null;
  assignedId: string | null;
  scope: string | null;
  scopeId: string | null;
  iat?: number;
  exp?: number;
}

@Injectable()
export class SharedJwtService {
  private publicKey: string;

  constructor(
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {
    const path = this.configService.get<string>('JWT_PUBLIC_KEY_PATH');
    if (!path) throw new Error('JWT_PUBLIC_KEY_PATH not defined');
    this.publicKey = readFileSync(path, 'utf8');
  }

  verify(token: string): JwtPayload {
    if (token.startsWith('Bearer ') || token.startsWith('bearer ')) {
      token = token.slice(7).trim();
    }
    try {
      return this.jwtService.verify(token, {
        publicKey: this.publicKey,
        algorithms: ['RS256'],
      }) as JwtPayload;
    } catch {
      throw new UnauthorizedException('Token invalide ou expiré');
    }
  }

  decode(token: string): JwtPayload | null {
    if (token.startsWith('Bearer ') || token.startsWith('bearer ')) {
      token = token.slice(7).trim();
    }
    return this.jwtService.decode(token) as JwtPayload | null;
  }
}