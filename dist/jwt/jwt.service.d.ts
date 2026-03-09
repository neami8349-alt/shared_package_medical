import { JwtService } from '@nestjs/jwt';
export declare class SharedJwtService {
    private jwtService;
    private publicKey;
    constructor(jwtService: JwtService);
    verify(token: string): any;
}
