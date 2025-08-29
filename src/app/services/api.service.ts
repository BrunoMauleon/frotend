import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}
  accounts() { return this.http.get<any[]>(`${environment.apiUrl}/accounts`); }
  pie() { return this.http.get<any[]>(`${environment.apiUrl}/dashboard/pie`); }
  topExpenses() { return this.http.get<any[]>(`${environment.apiUrl}/dashboard/top-expenses`); }
  balances() { return this.http.get<any[]>(`${environment.apiUrl}/dashboard/balances`); }
  transfer(data: any) { return this.http.post(`${environment.apiUrl}/transfers`, data); }
}
