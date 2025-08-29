import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
  <div class="container">
    <div class="header">
      <h1>RSG Banking</h1>
      <nav>
        <a class="link" routerLink="/login">Inicio de sesión</a> |
        <a class="link" routerLink="/dashboard">Página principal</a> |
        <a class="link" routerLink="/transferencias">Transferencias</a>
      </nav>
    </div>
    <router-outlet></router-outlet>
  </div>
  `
})
export class AppComponent {}
