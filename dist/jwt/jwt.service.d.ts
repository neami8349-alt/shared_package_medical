import { JwtService } from '@nestjs/jwt';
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
export declare class SharedJwtService {
    private jwtService;
    private configService;
    private publicKey;
    constructor(jwtService: JwtService, configService: ConfigService);
    verify(token: string): JwtPayload;
    decode(token: string): JwtPayload | null;
}
