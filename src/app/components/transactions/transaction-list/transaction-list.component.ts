import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TransactionService } from '../../../services/transaction.service';
import { BorrowTransaction } from '../../../models/transaction.model';
import { Observable } from 'rxjs';

@Component({
    selector: 'app-transaction-list',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="bg-white p-6 rounded shadow-sm border-t-4 border-green-500">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-2xl font-bold">All Transactions</h2>
      </div>

      <div *ngIf="transactions$ | async as transactions; else loading">
        <div class="overflow-x-auto">
          <table class="w-full text-sm text-left">
            <thead class="bg-gray-50 text-gray-700 uppercase border-b">
              <tr>
                <th class="px-4 py-3">ID</th>
                <th class="px-4 py-3">Book ID</th>
                <th class="px-4 py-3">Member ID</th>
                <th class="px-4 py-3">Borrow Date</th>
                <th class="px-4 py-3">Expected Return</th>
                <th class="px-4 py-3">Actual Return</th>
                <th class="px-4 py-3">Fine</th>
                <th class="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let tx of transactions" class="border-b hover:bg-gray-50 transition-colors">
                <td class="px-4 py-3 font-bold">#{{ tx.id }}</td>
                <td class="px-4 py-3 text-blue-600 font-medium">Book {{ tx.bookId }}</td>
                <td class="px-4 py-3 text-indigo-600 font-medium">Member {{ tx.memberId }}</td>
                <td class="px-4 py-3 text-xs">{{ tx.borrowDate | date:'medium' }}</td>
                <td class="px-4 py-3 text-xs">{{ tx.expectedReturnDate | date:'mediumDate' }}</td>
                <td class="px-4 py-3 text-xs">
                  <span *ngIf="tx.actualReturnDate">{{ tx.actualReturnDate | date:'medium' }}</span>
                  <span *ngIf="!tx.actualReturnDate" class="text-gray-400">Not returned</span>
                </td>
                <td class="px-4 py-3 font-bold" [class.text-red-500]="tx.fine > 0">
                  {{ tx.fine | currency:'EGP' }}
                </td>
                <td class="px-4 py-3">
                  <span [ngClass]="{
                    'bg-blue-100 text-blue-800': tx.status === 'Active',
                    'bg-green-100 text-green-800': tx.status === 'Returned',
                    'bg-red-100 text-red-800': tx.status === 'Overdue'
                  }" class="text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                    {{ tx.status }}
                  </span>
                </td>
              </tr>
              <tr *ngIf="transactions.length === 0">
                <td colspan="8" class="px-4 py-10 text-center text-gray-500">No transactions found.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <ng-template #loading>
        <div class="flex justify-center items-center py-20">
          <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-green-600"></div>
        </div>
      </ng-template>
    </div>
  `
})
export class TransactionListComponent implements OnInit {
    private txService = inject(TransactionService);
    transactions$!: Observable<BorrowTransaction[]>;

    ngOnInit() {
        this.transactions$ = this.txService.getAll();
    }
}
