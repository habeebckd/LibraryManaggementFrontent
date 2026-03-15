import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { BookService } from '../../../services/book.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="bg-white p-6 rounded shadow-sm max-w-2xl mx-auto">
      <h2 class="text-2xl font-bold mb-6">Add New Book</h2>
      
      <form [formGroup]="bookForm" (ngSubmit)="onSubmit()" class="space-y-4">
        <div>
          <label class="block text-gray-700 mb-1">Title</label>
          <input formControlName="title" type="text" class="w-full p-2 border rounded focus:ring-blue-500" />
          <div *ngIf="bookForm.get('title')?.touched && bookForm.get('title')?.invalid" class="text-red-500 text-sm mt-1">Title is required.</div>
        </div>

        <div>
          <label class="block text-gray-700 mb-1">Author</label>
          <input formControlName="author" type="text" class="w-full p-2 border rounded focus:ring-blue-500" />
          <div *ngIf="bookForm.get('author')?.touched && bookForm.get('author')?.invalid" class="text-red-500 text-sm mt-1">Author is required.</div>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-gray-700 mb-1">ISBN</label>
            <input formControlName="isbn" type="text" class="w-full p-2 border rounded focus:ring-blue-500" />
            <div *ngIf="bookForm.get('isbn')?.touched && bookForm.get('isbn')?.invalid" class="text-red-500 text-sm mt-1">ISBN is required.</div>
          </div>
          <div>
            <label class="block text-gray-700 mb-1">Total Copies</label>
            <input formControlName="totalCopies" type="number" class="w-full p-2 border rounded focus:ring-blue-500" />
            <div *ngIf="bookForm.get('totalCopies')?.touched && bookForm.get('totalCopies')?.invalid" class="text-red-500 text-sm mt-1">Valid number required.</div>
          </div>
          <div>
            <label class="block text-gray-700 mb-1">Price (INR)</label>
            <input formControlName="price" type="number" class="w-full p-2 border rounded focus:ring-blue-500" />
            <div *ngIf="bookForm.get('price')?.touched && bookForm.get('price')?.invalid" class="text-red-500 text-sm mt-1">Price is required.</div>
          </div>
        </div>

        <div>
          <label class="block text-gray-700 mb-1">Category</label>
          <input formControlName="category" type="text" class="w-full p-2 border rounded focus:ring-blue-500" />
          <div *ngIf="bookForm.get('category')?.touched && bookForm.get('category')?.invalid" class="text-red-500 text-sm mt-1">Category is required.</div>
        </div>

        <div class="flex justify-end space-x-3 pt-4 border-t">
          <button type="button" routerLink="/books" class="px-4 py-2 border rounded hover:bg-gray-100 transition-colors">Cancel</button>
          <button type="submit" [disabled]="bookForm.invalid || isSubmitting" class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 transition-colors">
            {{ isSubmitting ? 'Saving...' : 'Save Book' }}
          </button>
        </div>
      </form>

      <!-- Backend Validation Errors -->
      <div *ngIf="backendErrors" class="mt-6 p-4 bg-red-50 border border-red-200 rounded">
        <p class="text-red-800 font-bold mb-2">Please fix the following issues:</p>
        <ul class="list-disc list-inside text-red-700 text-sm">
          <li *ngFor="let err of backendErrors">{{ err }}</li>
        </ul>
      </div>
    </div>
  `
})
export class BookFormComponent {
  private fb = inject(FormBuilder);
  private bookService = inject(BookService);
  private router = inject(Router);

  bookForm = this.fb.group({
    title: ['', [Validators.required, Validators.maxLength(100)]],
    author: ['', [Validators.required, Validators.maxLength(100)]],
    isbn: ['', [Validators.required, Validators.maxLength(20)]],
    category: ['', [Validators.required, Validators.maxLength(50)]],
    totalCopies: [1, [Validators.required, Validators.min(1)]],
    price: [0, [Validators.required, Validators.min(0)]]
  });

  backendErrors: string[] | null = null;
  isSubmitting = false;

  onSubmit() {
    if (this.bookForm.valid) {
      this.isSubmitting = true;
      this.backendErrors = null;
      this.bookService.create(this.bookForm.value as any).subscribe({
        next: () => this.router.navigate(['/books']),
        error: (err: any) => {
          this.isSubmitting = false;
          if (err.status === 400 && err.error?.errors) {
            // Mapping ASP.NET style validation errors
            this.backendErrors = Object.keys(err.error.errors).map(key => {
              const val = err.error.errors[key];
              return Array.isArray(val) ? val.join(', ') : val;
            });
          } else {
            alert('Error saving book: ' + (err.error?.title || err.message));
          }
        }
      });
    }
  }
}
