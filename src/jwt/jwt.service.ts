import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { readFileSync } from 'fs';

@Injectable()
export class SharedJwtService {
  private publicKey: string;
  constructor(private jwtService: JwtService) {
    const path = process.env.JWT_PUBLIC_KEY_PATH;
    if (!path) throw new Error('JWT_PUBLIC_KEY_PATH not defined');
    this.publicKey = readFileSync(path, 'utf8');
  }

  verify(token: string) {
    if (token.startsWith('Bearer ')) token = token.slice(7).trim();
    try {
      return this.jwtService.verify(token, { publicKey: this.publicKey });
    } catch (err) {
      throw new UnauthorizedException('Token invalide ou expiré');
    }
  }
}