import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { AuthService } from './services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule],
  template: `
    <div class="min-h-screen flex flex-col">
      <nav *ngIf="authService.token$ | async" class="bg-blue-600 text-white p-4 flex justify-between items-center shadow-md">
        <h1 class="text-xl font-bold">Library System</h1>
        <div class="flex gap-4 items-center">
          <a routerLink="/dashboard" class="hover:text-blue-200">Dashboard</a>
          <a routerLink="/books" class="hover:text-blue-200">Books</a>
          <a routerLink="/members" class="hover:text-blue-200">Members</a>
          <a routerLink="/transactions/borrow" class="hover:text-blue-200">Borrow Book</a>
          <a routerLink="/transactions/return" class="hover:text-blue-200">Return Book</a>
          <button (click)="logout()" class="bg-red-500 hover:bg-red-600 px-3 py-1 rounded">Logout</button>
        </div>
      </nav>
      <main class="flex-grow p-4 md:p-8">
        <router-outlet></router-outlet>
      </main>
    </div>
  `
})
export class AppComponent {
  authService = inject(AuthService);

  logout() {
    this.authService.logout();
  }
}
