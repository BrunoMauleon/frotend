import { Component, OnInit, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../services/api.service';
import { NgChartsModule } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';

@Component({
  standalone: true,
  imports: [CommonModule, NgChartsModule],
  selector: 'app-dashboard',
  template: `
    <div *ngIf="error" class="error" style="color:#fca5a5; margin: 20px;">{{ error }}</div>
    <div class="grid grid-3" *ngIf="!error">
      <div class="card">
        <h3>Historial de transacciones</h3>
        <canvas baseChart
          [data]="pieChartData"
          [type]="'pie'">
        </canvas>
        <small>Solo se implementa el gráfico circular. Las cuentas destino usan misma moneda.</small>
      </div>
      <div class="card">
        <h3>Gastos principales</h3>
        <ol>
          <li *ngFor="let x of topExpenses()">
            {{ x.concept }} — {{ x.total | currency:'MXN':'symbol-narrow' }}
          </li>
        </ol>
      </div>
      <div class="card">
        <h3>Saldo actual</h3>
        <table class="table">
          <thead><tr><th>Cuenta</th><th>Moneda</th><th>Saldo</th></tr></thead>
          <tbody>
            <tr *ngFor="let a of balances()">
              <td>{{ a.number }}</td>
              <td>{{ a.currency }}</td>
              <td>{{ a.balance | currency:a.currency:'symbol-narrow' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class DashboardPage implements OnInit {
  balances = signal<any[]>([]);
  topExpenses = signal<any[]>([]);
  pieChartData: ChartConfiguration<'pie'>['data'] = { labels: [], datasets: [{ data: [] }] };
  error = '';

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.balances().subscribe({
      next: x => this.balances.set(x),
      error: err => this.error = err?.error?.error || 'Error al cargar saldos'
    });
    this.api.topExpenses().subscribe({
      next: x => this.topExpenses.set(x),
      error: err => this.error = err?.error?.error || 'Error al cargar gastos principales'
    });
    this.api.pie().subscribe({
      next: data => {
        this.pieChartData = {
          labels: data.map((d:any) => d.toAccountNumber),
          datasets: [{ data: data.map((d:any) => d.total) }]
        };
      },
      error: err => this.error = err?.error?.error || 'Error al cargar gráfico de transacciones'
    });
  }
}
