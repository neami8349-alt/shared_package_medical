import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import * as fs from 'fs';
import { SharedJwtService } from './jwt.service';

@Module({
  imports: [
    ConfigModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {

        const privateKeyPath = config.get<string>('JWT_PRIVATE_KEY_PATH');

        if (!privateKeyPath) {
          throw new Error('JWT_PRIVATE_KEY_PATH is not defined');
        }

        return {
          privateKey: fs.readFileSync(privateKeyPath, 'utf8'),
          signOptions: {
            algorithm: 'RS256',
            expiresIn: config.get('JWT_ACCESS_TOKEN_EXPIRY') || '15m',
          },
        };
      },
    }),
  ],
  providers: [SharedJwtService],
  exports: [SharedJwtService],
})
export class SharedJwtModule {}