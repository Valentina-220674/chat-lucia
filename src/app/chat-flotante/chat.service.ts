import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../enviroments/environment.dev';

@Injectable({ providedIn: 'root' })
export class ChatService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  sendMessage(message: string): Observable<{ reply: string }> {
    const body = { message };
    return this.http.post<{ reply: string }>(`${this.apiUrl}/api/chat`, body);
  }
}