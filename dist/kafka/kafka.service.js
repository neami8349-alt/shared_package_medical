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
var KafkaService_1;
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.KafkaService = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const rxjs_1 = require("rxjs");
const operators_1 = require("rxjs/operators");
let KafkaService = KafkaService_1 = class KafkaService {
    constructor(client, enabled = true) {
        this.client = client;
        this.enabled = enabled;
        this.logger = new common_1.Logger(KafkaService_1.name);
    }
    emit(topic, message) {
        if (!this.enabled) {
            this.logger.log(`Kafka disabled, skipping emit to ${topic}`, message);
            return (0, rxjs_1.of)({});
        }
        return this.client.emit(topic, message).pipe((0, operators_1.catchError)(err => {
            this.logger.error(`Emit to ${topic} failed`, err);
            return (0, rxjs_1.of)({});
        }));
    }
    send(topic, message) {
        if (!this.enabled) {
            this.logger.log(`Kafka disabled, skipping send to ${topic}`, message);
            return (0, rxjs_1.of)({});
        }
        return this.client.send(topic, message).pipe((0, operators_1.catchError)(err => {
            this.logger.error(`Send to ${topic} failed`, err);
            return (0, rxjs_1.of)({});
        }));
    }
};
exports.KafkaService = KafkaService;
exports.KafkaService = KafkaService = KafkaService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof microservices_1.ClientKafka !== "undefined" && microservices_1.ClientKafka) === "function" ? _a : Object, Object])
], KafkaService);
