import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AuthService {
  tokenKey = 'rsg_token';
  constructor(private http: HttpClient) {}
  login(username: string, password: string) {
    return this.http.post<any>(`${environment.apiUrl}/auth/login`, { username, password })
      .pipe(tap(res => localStorage.setItem(this.tokenKey, res.token)));
  }
  logout() { localStorage.removeItem(this.tokenKey); }
  get token(): string | null { return localStorage.getItem(this.tokenKey); }
}
