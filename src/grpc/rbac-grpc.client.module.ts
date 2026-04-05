import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { RbacGrpcClient } from './rbac-grpc.client';

@Module({
  imports: [ConfigModule],
  providers: [RbacGrpcClient],
  exports: [RbacGrpcClient],
})
export class RbacGrpcClientModule {}