"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.KafkaMockService = void 0;
const common_1 = require("@nestjs/common");
const rxjs_1 = require("rxjs");
let KafkaMockService = class KafkaMockService {
    constructor() {
        this.logger = new common_1.Logger('KafkaMockService');
    }
    emit(topic, message) {
        this.logger.log(`Mock emit to ${topic}`, message);
        return (0, rxjs_1.of)({});
    }
    send(topic, message) {
        this.logger.log(`Mock send to ${topic}`, message);
        return (0, rxjs_1.of)({});
    }
};
exports.KafkaMockService = KafkaMockService;
exports.KafkaMockService = KafkaMockService = __decorate([
    (0, common_1.Injectable)()
], KafkaMockService);
//# sourceMappingURL=kafka.mock.js.map