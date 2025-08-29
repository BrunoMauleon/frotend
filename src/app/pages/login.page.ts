import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [FormsModule],
  template: `
  <div class="card" style="max-width:400px;margin:40px auto;">
    <h2>Inicio de sesión</h2>
    <form (ngSubmit)="submit()">
      <div>
        <label>Usuario</label>
        <input [(ngModel)]="username" name="username" required />
      </div>
      <div style="margin-top:8px;">
        <label>Contraseña</label>
        <input [(ngModel)]="password" name="password" type="password" required />
      </div>
      <div style="margin-top:12px; display:flex; gap:8px;">
        <button class="primary" type="submit">Entrar</button>
        <button class="secondary" type="button" (click)="clear()">Limpiar</button>
      </div>
      <p *ngIf="error" style="color:#fca5a5">{{ error }}</p>
    </form>
  </div>
  `
})
export class LoginPage {
  username = 'admin';
  password = 'admin123';
  error = '';
  constructor(private auth: AuthService, private router: Router) {}
  submit() {
    this.error = '';
    this.auth.login(this.username, this.password).subscribe({
      next: () => this.router.navigateByUrl('/dashboard'),
      error: err => this.error = err?.error?.error || 'Error de autenticación'
    });
  }
  clear() { this.username = ''; this.password = ''; this.error = ''; }
}
