import { ClientKafka } from '@nestjs/microservices';
import { Observable } from 'rxjs';
export declare class KafkaService {
    private client;
    private enabled;
    private readonly logger;
    constructor(client: ClientKafka, enabled?: boolean);
    emit(topic: string, message: any): Observable<any>;
    send(topic: string, message: any): Observable<any>;
}
