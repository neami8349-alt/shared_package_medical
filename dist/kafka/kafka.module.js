"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var KafkaModule_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.KafkaModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const microservices_1 = require("@nestjs/microservices");
const kafka_service_1 = require("./kafka.service");
const kafka_mock_1 = require("./kafka.mock");
let KafkaModule = KafkaModule_1 = class KafkaModule {
    static register() {
        return {
            module: KafkaModule_1,
            imports: [config_1.ConfigModule],
            providers: [
                {
                    provide: kafka_service_1.KafkaService,
                    useFactory: async (configService) => {
                        const enabled = configService.get('KAFKA_ENABLED') === 'true';
                        if (!enabled) {
                            return new kafka_mock_1.KafkaMockService();
                        }
                        const brokers = [
                            configService.get('KAFKA_BROKER') || 'localhost:9092',
                        ];
                        const client = new microservices_1.ClientKafka({
                            client: {
                                brokers,
                            },
                            consumer: {
                                groupId: 'shared-consumer',
                            },
                        });
                        await client.connect();
                        return new kafka_service_1.KafkaService(client, true);
                    },
                    inject: [config_1.ConfigService],
                },
            ],
            exports: [kafka_service_1.KafkaService],
        };
    }
};
exports.KafkaModule = KafkaModule;
exports.KafkaModule = KafkaModule = KafkaModule_1 = __decorate([
    (0, common_1.Module)({})
], KafkaModule);
//# sourceMappingURL=kafka.module.js.map