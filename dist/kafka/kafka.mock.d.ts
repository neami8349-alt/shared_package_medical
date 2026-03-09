import { Observable } from 'rxjs';
export declare class KafkaMockService {
    private readonly logger;
    emit(topic: string, message: any): Observable<any>;
    send(topic: string, message: any): Observable<any>;
}
