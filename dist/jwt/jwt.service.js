"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SharedJwtService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const fs_1 = require("fs");
const config_1 = require("@nestjs/config");
let SharedJwtService = class SharedJwtService {
    constructor(jwtService, configService) {
        this.jwtService = jwtService;
        this.configService = configService;
        const path = this.configService.get('JWT_PUBLIC_KEY_PATH');
        if (!path)
            throw new Error('JWT_PUBLIC_KEY_PATH not defined');
        this.publicKey = (0, fs_1.readFileSync)(path, 'utf8');
    }
    verify(token) {
        if (token.startsWith('Bearer ') || token.startsWith('bearer ')) {
            token = token.slice(7).trim();
        }
        try {
            return this.jwtService.verify(token, {
                publicKey: this.publicKey,
                algorithms: ['RS256'],
            });
        }
        catch {
            throw new common_1.UnauthorizedException('Token invalide ou expiré');
        }
    }
    decode(token) {
        if (token.startsWith('Bearer ') || token.startsWith('bearer ')) {
            token = token.slice(7).trim();
        }
        return this.jwtService.decode(token);
    }
};
exports.SharedJwtService = SharedJwtService;
exports.SharedJwtService = SharedJwtService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        config_1.ConfigService])
], SharedJwtService);
