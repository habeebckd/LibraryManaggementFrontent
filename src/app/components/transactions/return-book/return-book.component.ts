import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TransactionService } from '../../../services/transaction.service';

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
          <label class="block text-gray-700 mb-1">Transaction ID</label>
          <input formControlName="transactionId" type="number" class="w-full p-2 border rounded focus:ring-blue-500" />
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

  returnForm = this.fb.group({
    transactionId: [null, Validators.required]
  });

  successResponse: any = null;
  errorMessage = '';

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
