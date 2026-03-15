import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TransactionService } from '../../../services/transaction.service';
import { BookService } from '../../../services/book.service';
import { MemberService } from '../../../services/member.service';
import { Book } from '../../../models/book.model';
import { Member } from '../../../models/member.model';

@Component({
  selector: 'app-borrow-book',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="bg-white p-6 rounded shadow-sm max-w-lg mx-auto">
      <h2 class="text-2xl font-bold mb-6">Issue Book to Member</h2>
      
      <div *ngIf="successMessage" class="mb-4 bg-green-100 text-green-800 p-3 rounded">
        {{ successMessage }}
      </div>

      <div *ngIf="errorMessage" class="mb-4 bg-red-100 text-red-800 p-3 rounded">
        {{ errorMessage }}
      </div>

      <form [formGroup]="borrowForm" (ngSubmit)="onSubmit()" class="space-y-4">
        <div>
          <label class="block text-gray-700 mb-1">Select Book</label>
          <select formControlName="bookId" class="w-full p-2 border rounded focus:ring-blue-500 bg-white">
            <option [ngValue]="null" disabled>Select a book...</option>
            <option *ngFor="let book of availableBooks" [ngValue]="book.id">
              {{ book.title }} by {{ book.author }} ({{ book.availableCopies }} available)
            </option>
          </select>
        </div>

        <div>
          <label class="block text-gray-700 mb-1">Select Member</label>
          <select formControlName="memberId" class="w-full p-2 border rounded focus:ring-blue-500 bg-white">
            <option [ngValue]="null" disabled>Select a member...</option>
            <option *ngFor="let member of activeMembers" [ngValue]="member.id">
              {{ member.name }} ({{ member.email }})
            </option>
          </select>
        </div>

        <button type="submit" [disabled]="borrowForm.invalid" class="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50">
          Issue Book
        </button>
      </form>
    </div>
  `
})
export class BorrowBookComponent {
  private fb = inject(FormBuilder);
  private txService = inject(TransactionService);
  private bookService = inject(BookService);
  private memberService = inject(MemberService);

  borrowForm = this.fb.group({
    bookId: [null, Validators.required],
    memberId: [null, Validators.required]
  });

  availableBooks: Book[] = [];
  activeMembers: Member[] = [];

  successMessage = '';
  errorMessage = '';

  ngOnInit() {
    this.bookService.getAll().subscribe(books => {
      this.availableBooks = books.filter(b => b.availableCopies && b.availableCopies > 0);
    });

    this.memberService.getAll().subscribe(members => {
      this.activeMembers = members.filter(m => m.isActive);
    });
  }

  onSubmit() {
    this.successMessage = '';
    this.errorMessage = '';

    if (this.borrowForm.valid) {
      const formValue = this.borrowForm.value;
      this.txService.borrow({ bookId: formValue.bookId!, memberId: formValue.memberId! }).subscribe({
        next: (res: any) => {
          this.successMessage = `Success: ${res.message} (Transaction ID: ${res.transactionId})`;
          this.borrowForm.reset();
        },
        error: (err: any) => this.errorMessage = err.error?.title || err.message
      });
    }
  }
}
