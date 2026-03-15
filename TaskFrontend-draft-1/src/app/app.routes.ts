import { Routes } from '@angular/router';
import { authGuard, roleGuard } from './guards/auth.guard';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { BookListComponent } from './components/books/book-list/book-list.component';
import { BookFormComponent } from './components/books/book-form/book-form.component';
import { MemberListComponent } from './components/members/member-list/member-list.component';
import { MemberFormComponent } from './components/members/member-form/member-form.component';
import { BorrowBookComponent } from './components/transactions/borrow-book/borrow-book.component';
import { ReturnBookComponent } from './components/transactions/return-book/return-book.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard]
  },
  {
    path: 'books',
    component: BookListComponent,
    canActivate: [authGuard]
  },
  {
    path: 'books/add',
    component: BookFormComponent,
    canActivate: [authGuard, roleGuard(['Admin'])]
  },
  {
    path: 'books/edit/:id',
    component: BookFormComponent,
    canActivate: [authGuard, roleGuard(['Admin'])]
  },
  {
    path: 'members',
    component: MemberListComponent,
    canActivate: [authGuard]
  },
  {
    path: 'members/add',
    component: MemberFormComponent,
    canActivate: [authGuard, roleGuard(['Admin'])]
  },
  {
    path: 'transactions/borrow',
    component: BorrowBookComponent,
    canActivate: [authGuard]
  },
  {
    path: 'transactions/return',
    component: ReturnBookComponent,
    canActivate: [authGuard]
  },
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: '/dashboard' }
];
