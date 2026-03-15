import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { BookService } from '../../../services/book.service';
import { Book } from '../../../models/book.model';
import { debounceTime, distinctUntilChanged, switchMap, startWith } from 'rxjs/operators';
import { BehaviorSubject, combineLatest, Observable, of } from 'rxjs';
import { RouterLink } from '@angular/router';
import { PurchaseService } from '../../../services/purchase.service';
import { RazorpayService } from '../../../services/razorpay.service';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="bg-white p-6 rounded shadow-sm">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-2xl font-bold">Books</h2>
        <button routerLink="/books/add" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Add Book</button>
      </div>

      <div class="mb-4">
        <input 
          [formControl]="searchControl" 
          type="text" 
          placeholder="Search by title, author, or ISBN..." 
          class="w-full md:w-1/3 p-2 border rounded focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-sm text-left">
          <thead class="bg-gray-50 text-gray-700 uppercase border-b">
            <tr>
              <th class="px-4 py-3">Title</th>
              <th class="px-4 py-3">Author</th>
              <th class="px-4 py-3">ISBN</th>
              <th class="px-4 py-3">Category</th>
              <th class="px-4 py-3">Price</th>
              <th class="px-4 py-3">Availability</th>
              <th class="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let book of books" class="border-b hover:bg-gray-50">
              <td class="px-4 py-3 font-medium text-gray-900">{{ book.title }}</td>
              <td class="px-4 py-3">{{ book.author }}</td>
              <td class="px-4 py-3">{{ book.isbn }}</td>
              <td class="px-4 py-3">{{ book.category }}</td>
              <td class="px-4 py-3 font-bold text-indigo-600">{{ book.price | currency:'INR' }}</td>
              <td class="px-4 py-3">
                <span class="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                  {{ book.availableCopies }} / {{ book.totalCopies }}
                </span>
              </td>
              <td class="px-4 py-3 text-right space-x-2">
                <button (click)="buyBook(book)" class="bg-indigo-600 text-white px-3 py-1 rounded text-xs hover:bg-indigo-700">Buy</button>
                <button class="text-blue-600 hover:underline text-xs">Edit</button>
                <button (click)="deleteBook(book.id)" class="text-red-600 hover:underline text-xs">Delete</button>
              </td>
            </tr>
            <tr *ngIf="books.length === 0">
              <td colspan="6" class="px-4 py-8 text-center text-gray-500">No books found.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination Controls -->
      <div class="mt-4 flex justify-between items-center bg-gray-50 p-3 rounded">
        <span class="text-sm text-gray-700">Page {{ currentPage }} of {{ totalPages || 1 }}</span>
        <div class="space-x-2">
          <button [disabled]="currentPage === 1" (click)="setPage(currentPage - 1)" class="px-3 py-1 border rounded disabled:opacity-50 bg-white">Previous</button>
          <button [disabled]="currentPage >= totalPages" (click)="setPage(currentPage + 1)" class="px-3 py-1 border rounded disabled:opacity-50 bg-white">Next</button>
        </div>
      </div>
    </div>
  `
})
export class BookListComponent implements OnInit {
  private bookService = inject(BookService);
  private purchaseService = inject(PurchaseService);
  private razorpayService = inject(RazorpayService);

  searchControl = new FormControl('');
  pageSubject = new BehaviorSubject<number>(1);
  pageSize = 10;

  books: Book[] = [];
  totalItems = 0;
  currentPage = 1;

  get totalPages(): number {
    return Math.ceil(this.totalItems / this.pageSize);
  }

  ngOnInit() {
    combineLatest([
      this.searchControl.valueChanges.pipe(startWith(''), debounceTime(300), distinctUntilChanged()),
      this.pageSubject
    ]).pipe(
      switchMap(([searchTerm, page]) => {
        this.currentPage = page;
        return this.bookService.search(searchTerm || '', page, this.pageSize);
      })
    ).subscribe(res => {
      this.books = res.items;
      this.totalItems = res.total;
    });
  }

  setPage(page: number) {
    this.pageSubject.next(page);
  }

  deleteBook(id: number) {
    if (confirm('Are you sure you want to delete this book?')) {
      this.bookService.delete(id).subscribe(() => {
        // refresh list
        this.setPage(this.currentPage);
      });
    }
  }

  buyBook(book: Book) {
    // For demonstration, we use a mock memberId (e.g., 1)
    // In a real app, this would come from the logged-in user context
    const memberId = 1;

    this.purchaseService.createOrder({ bookId: book.id, memberId }).subscribe({
      next: (order) => {
        const options = {
          key: 'rzp_test_iA2stFg1qD86OQ',
          amount: order.amount * 100, // razorpay expects paise
          currency: order.currency,
          name: 'Library Management System',
          description: `Buying ${book.title}`,
          order_id: order.razorpayOrderId,
          handler: (response: any) => {
            this.verifyPayment(order.purchaseId, response);
          },
          theme: { color: '#4f46e5' }
        };
        this.razorpayService.openCheckout(options);
      },
      error: (err) => alert('Error creating purchase order: ' + err.message)
    });
  }

  private verifyPayment(purchaseId: number, rzpResponse: any) {
    this.purchaseService.verifyPayment({
      purchaseId: purchaseId,
      razorpayOrderId: rzpResponse.razorpay_order_id,
      razorpayPaymentId: rzpResponse.razorpay_payment_id,
      razorpaySignature: rzpResponse.razorpay_signature
    }).subscribe({
      next: (res) => alert('Payment Verified! ' + res.message),
      error: (err) => alert('Payment Verification Failed: ' + err.message)
    });
  }
}
