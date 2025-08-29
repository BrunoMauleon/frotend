import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  selector: 'app-transfer',
  template: `
  <div class="card">
    <h3>Transferencias</h3>
    <form (ngSubmit)="submit()">
      <div>
        <label>Cuenta de origen</label>
        <select [(ngModel)]="fromAccountId" name="fromAccountId" required>
          <option *ngFor="let a of accounts" [value]="a.id">{{ a.number }} ({{ a.balance | currency:'MXN' }})</option>
        </select>
      </div>
      <div style="margin-top:8px;">
        <label>Cuenta destino (8 dígitos)</label>
        <input [(ngModel)]="toAccountNumber" name="toAccountNumber" maxlength="8" minlength="8" required />
      </div>
      <div style="margin-top:8px;">
        <label>Cantidad</label>
        <input type="number" step="0.01" [(ngModel)]="amount" name="amount" required />
      </div>
      <div style="margin-top:8px;">
        <label>Concepto</label>
        <input [(ngModel)]="concept" name="concept" placeholder="Opcional" />
      </div>
      <div style="margin-top:12px; display:flex; gap:8px;">
        <button class="primary" type="submit">Transferir</button>
        <button class="secondary" type="button" (click)="cancel()">Cancelar</button>
      </div>
    </form>
    <p *ngIf="msg" style="color:#93c5fd">{{ msg }}</p>
    <p *ngIf="err" style="color:#fca5a5">{{ err }}</p>
  </div>
  `
})
export class TransferPage implements OnInit {
  accounts: any[] = [];
  fromAccountId!: number;
  toAccountNumber = '';
  amount: number | null = null;
  concept = '';
  msg = ''; err = '';

  constructor(private api: ApiService) {}
  ngOnInit() {
    this.api.accounts().subscribe({
      next: x => {
        this.accounts = x;
        if (x.length) this.fromAccountId = x[0].id;
      },
      error: err => this.err = err?.error?.error || 'Error al cargar cuentas'
    });
  }
  submit() {
    this.msg=''; this.err='';
    this.api.transfer({ fromAccountId: this.fromAccountId, toAccountNumber: this.toAccountNumber, amount: this.amount, concept: this.concept })
      .subscribe({
        next: _ => { this.msg = 'Transferencia realizada'; this.clear(); this.refreshBalances(); },
        error: e => this.err = e?.error?.error || 'Error en la transferencia'
      });
  }
  cancel() { this.clear(); this.msg = 'Formulario limpiado'; }
  clear() {
    if (this.accounts.length) this.fromAccountId = this.accounts[0].id;
    this.toAccountNumber = ''; this.amount = null; this.concept = '';
  }
  refreshBalances() { this.api.accounts().subscribe(x => this.accounts = x); }
}
