import { Injectable, Logger } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable()
export class KafkaService {
  private readonly logger = new Logger(KafkaService.name);
  constructor(private client: ClientKafka, private enabled = true) {}

  emit(topic: string, message: any): Observable<any> {
    if (!this.enabled) {
      this.logger.log(`Kafka disabled, skipping emit to ${topic}`, message);
      return of({});
    }
    return this.client.emit(topic, message).pipe(
      catchError(err => {
        this.logger.error(`Emit to ${topic} failed`, err);
        return of({});
      }),
    );
  }

  send(topic: string, message: any): Observable<any> {
    if (!this.enabled) {
      this.logger.log(`Kafka disabled, skipping send to ${topic}`, message);
      return of({});
    }
    return this.client.send(topic, message).pipe(
      catchError(err => {
        this.logger.error(`Send to ${topic} failed`, err);
        return of({});
      }),
    );
  }
}