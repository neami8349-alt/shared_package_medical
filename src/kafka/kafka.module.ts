import { Module, DynamicModule } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ClientKafka } from '@nestjs/microservices';
import { KafkaService } from './kafka.service';
import { KafkaMockService } from './kafka.mock';

@Module({})
export class KafkaModule {
  static register(): DynamicModule {
    return {
      module: KafkaModule,
      imports: [ConfigModule],
      providers: [
        {
          provide: KafkaService,
          useFactory: async (configService: ConfigService) => {

            const enabled = configService.get('KAFKA_ENABLED') === 'true';

            if (!enabled) {
              return new KafkaMockService();
            }

            const brokers = [
              configService.get<string>('KAFKA_BROKER') || 'localhost:9092',
            ];

            const client = new ClientKafka({
              client: {
                brokers,
              },
              consumer: {
                groupId: 'shared-consumer',
              },
            });

            await client.connect();

            return new KafkaService(client, true);
          },
          inject: [ConfigService],
        },
      ],
      exports: [KafkaService],
    };
  }
}