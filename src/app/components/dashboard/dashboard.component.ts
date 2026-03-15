import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../services/dashboard.service';
import { DashboardSummary } from '../../models/dashboard.model';
import { Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { RazorpayService } from '../../services/razorpay.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6">
      <div class="flex justify-between items-center">
        <h2 class="text-2xl font-bold">Dashboard</h2>
        <button (click)="testPayment()" class="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded shadow">
          Test Razorpay Payment
        </button>
      </div>
      
      <ng-container *ngIf="summary$ | async as summary; else loading">
        <!-- KPI Cards -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div class="bg-white p-4 rounded shadow-sm border-l-4 border-blue-500">
            <p class="text-sm text-gray-500">Total Books</p>
            <p class="text-2xl font-bold">{{ summary.totalBooks }}</p>
          </div>
          <div class="bg-white p-4 rounded shadow-sm border-l-4 border-green-500">
            <p class="text-sm text-gray-500">Total Members</p>
            <p class="text-2xl font-bold">{{ summary.totalMembers }}</p>
          </div>
          <div class="bg-white p-4 rounded shadow-sm border-l-4 border-yellow-500">
            <p class="text-sm text-gray-500">Currently Borrowed</p>
            <p class="text-2xl font-bold">{{ summary.currentlyBorrowed }}</p>
          </div>
          <div class="bg-white p-4 rounded shadow-sm border-l-4 border-red-500">
            <p class="text-sm text-gray-500">Overdue Books</p>
            <p class="text-2xl font-bold text-red-600">{{ summary.overdueCount }}</p>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <!-- Top Books Chart (Simplified as List) -->
          <div class="bg-white p-6 rounded shadow-sm">
            <h3 class="text-lg font-bold mb-4">Top 5 Borrowed Books</h3>
            <ul class="space-y-3">
              <li *ngFor="let book of summary.topBooks" class="flex justify-between items-center border-b pb-2">
                <span>{{ book.title }}</span>
                <span class="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">{{ book.borrowCount }} borrows</span>
              </li>
            </ul>
          </div>

          <!-- Overdue Books Table -->
          <div class="bg-white p-6 rounded shadow-sm">
            <h3 class="text-lg font-bold mb-4 text-red-600">Overdue Today</h3>
            <div class="overflow-x-auto">
              <table class="w-full text-sm text-left">
                <thead class="bg-gray-50 text-gray-700 uppercase">
                  <tr>
                    <th class="px-4 py-2">Book</th>
                    <th class="px-4 py-2">Member</th>
                    <th class="px-4 py-2">Days</th>
                    <th class="px-4 py-2">Fine</th>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let obs of summary.overdueBooks" class="border-b">
                    <td class="px-4 py-2">{{ obs.bookTitle }}</td>
                    <td class="px-4 py-2">
                      <div>{{ obs.memberName }}</div>
                      <div class="text-xs text-gray-500">{{ obs.memberPhone }}</div>
                    </td>
                    <td class="px-4 py-2 text-red-600 font-bold">{{ obs.overdueDays }}</td>
                    <td class="px-4 py-2">{{ obs.fine | currency:'EGP' }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p *ngIf="!summary.overdueBooks?.length" class="text-gray-500 text-sm mt-4">No books are overdue today.</p>
          </div>
        </div>
      </ng-container>

      <ng-template #loading>
        <div class="flex justify-center items-center py-10">
          <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </ng-template>

      <div *ngIf="error" class="bg-red-100 text-red-800 p-4 rounded">
        Failed to load dashboard: {{ error }}
      </div>
    </div>
  `
})
export class DashboardComponent implements OnInit {
  private dashboardService = inject(DashboardService);
  private razorpayService = inject(RazorpayService);
  summary$!: Observable<DashboardSummary | null>;
  error: string | null = null;

  ngOnInit() {
    this.summary$ = this.dashboardService.getSummary().pipe(
      catchError(err => {
        this.error = err.message;
        return of(null);
      })
    );
  }

  testPayment() {
    const options = {
      key: 'rzp_test_iA2stFg1qD86OQ', // Enter the Key ID generated from the Dashboard
      amount: 50000, // Amount is in currency subunits. Default currency is INR. Hence, 50000 refers to 500 INR
      currency: 'INR',
      name: 'Library Management System',
      description: 'Test Library Fine Payment',
      image: 'https://example.com/your_logo',
      handler: function (response: any) {
        alert(
          'Payment Successful!\n' +
          'Payment ID: ' + response.razorpay_payment_id
        );
      },
      prefill: {
        name: 'Test Member',
        email: 'test@example.com',
        contact: '9999999999'
      },
      notes: {
        address: 'Library Address'
      },
      theme: {
        color: '#4f46e5' // Indigo 600
      }
    };

    this.razorpayService.openCheckout(options);
  }
}
