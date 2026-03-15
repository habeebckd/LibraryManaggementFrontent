import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TransactionService } from '../../../services/transaction.service';
import { BookService } from '../../../services/book.service';
import { MemberService } from '../../../services/member.service';
import { BorrowTransaction } from '../../../models/transaction.model';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-return-book',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="bg-white p-6 rounded shadow-sm max-w-lg mx-auto">
      <h2 class="text-2xl font-bold mb-6">Process Return</h2>
      
      <div *ngIf="successResponse" class="mb-4 bg-green-100 p-4 rounded border border-green-200">
        <p class="text-green-800 font-bold">{{ successResponse.message }}</p>
        <div class="mt-2 text-sm text-green-700 grid grid-cols-2 gap-2">
           <span>Overdue Days: <strong>{{ successResponse.overdueDays }}</strong></span>
           <span>Fine: <strong>{{ successResponse.fine | currency:'EGP' }}</strong></span>
        </div>
      </div>

      <div *ngIf="errorMessage" class="mb-4 bg-red-100 text-red-800 p-3 rounded">
        {{ errorMessage }}
      </div>

      <form [formGroup]="returnForm" (ngSubmit)="onSubmit()" class="space-y-4">
        <div>
          <label class="block text-gray-700 mb-1">Select Active Transaction</label>
          <select formControlName="transactionId" class="w-full p-2 border rounded focus:ring-blue-500 bg-white">
            <option [ngValue]="null" disabled>Select a transaction...</option>
            <option *ngFor="let tx of activeTransactions" [ngValue]="tx.id">
              TX #{{ tx.id }} - {{ tx['bookTitle'] || 'Book ID: ' + tx.bookId }} borrowed by {{ tx['memberName'] || 'Member ID: ' + tx.memberId }}
            </option>
          </select>
        </div>

        <button type="submit" [disabled]="returnForm.invalid" class="w-full px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50">
          Process Return
        </button>
      </form>
    </div>
  `
})
export class ReturnBookComponent {
  private fb = inject(FormBuilder);
  private txService = inject(TransactionService);
  private bookService = inject(BookService);
  private memberService = inject(MemberService);

  returnForm = this.fb.group({
    transactionId: [null, Validators.required]
  });


  activeTransactions: (BorrowTransaction & { bookTitle?: string, memberName?: string })[] = [];

  successResponse: any = null;
  errorMessage = '';

  ngOnInit() {
    forkJoin({
      transactions: this.txService.getAll(),
      books: this.bookService.getAll(),
      members: this.memberService.getAll()
    }).subscribe(({ transactions, books, members }) => {
      // Filter for active transactions (assuming actualReturnDate is null for active ones)
      const active = transactions.filter(t => !t.actualReturnDate);

      // Map the titles and names for better display
      this.activeTransactions = active.map(tx => ({
        ...tx,
        bookTitle: books.find(b => b.id === tx.bookId)?.title,
        memberName: members.find(m => m.id === tx.memberId)?.name
      }));
    });
  }

  onSubmit() {
    this.successResponse = null;
    this.errorMessage = '';

    if (this.returnForm.valid) {
      this.txService.returnBook({ transactionId: this.returnForm.value.transactionId! }).subscribe({
        next: (res: any) => {
          this.successResponse = res;
          this.returnForm.reset();
        },
        error: (err: any) => this.errorMessage = err.error?.title || err.message
      });
    }
  }
}
