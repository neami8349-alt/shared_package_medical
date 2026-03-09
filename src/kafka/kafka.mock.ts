import { Injectable, Logger } from '@nestjs/common';
import { Observable, of } from 'rxjs';

@Injectable()
export class KafkaMockService {
  private readonly logger = new Logger('KafkaMockService');

  emit(topic: string, message: any): Observable<any> {
    this.logger.log(`Mock emit to ${topic}`, message);
    return of({});
  }

  send(topic: string, message: any): Observable<any> {
    this.logger.log(`Mock send to ${topic}`, message);
    return of({});
  }
}