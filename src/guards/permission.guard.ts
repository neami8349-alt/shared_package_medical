import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { RbacGrpcClient } from '../grpc/rbac-grpc.client';
import { Redis } from 'ioredis';
import { InjectRedis } from '@nestjs-modules/ioredis';
import { PERMISSION_KEY } from '../decorators/permission.decorator';

@Injectable()
export class PermissionGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private rbacClient: RbacGrpcClient,
    @InjectRedis() private readonly redis: Redis,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user?.sub) throw new UnauthorizedException('Utilisateur non authentifié');

    const permissionCode = this.reflector.get<string>(
      PERMISSION_KEY,
      context.getHandler(),
    );
    if (!permissionCode) return true;

    if (!user.assignedId) throw new UnauthorizedException('Aucun rôle actif dans le token');

    const cacheKey = `perm:${user.sub}:${user.assignedId}:${permissionCode}`;

    const cached = await this.redis.get(cacheKey);
    if (cached !== null) return cached === 'true';

    const hasPermission = await this.rbacClient.checkPermission(
      user.sub,
      permissionCode,
      user.assignedId,
    );

    await this.redis.set(cacheKey, hasPermission ? 'true' : 'false', 'EX', 300);
    return hasPermission;
  }
}