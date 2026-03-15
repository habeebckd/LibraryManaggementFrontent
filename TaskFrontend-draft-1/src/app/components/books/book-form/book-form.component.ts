import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { BookService } from '../../../services/book.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Book } from '../../../models/book.model';

@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="bg-white p-6 rounded shadow-sm max-w-2xl mx-auto">
      <h2 class="text-2xl font-bold mb-6">{{ isEditMode ? 'Edit Book' : 'Add New Book' }}</h2>
      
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
        </div>

        <div>
          <label class="block text-gray-700 mb-1">Category</label>
          <input formControlName="category" type="text" class="w-full p-2 border rounded focus:ring-blue-500" />
          <div *ngIf="bookForm.get('category')?.touched && bookForm.get('category')?.invalid" class="text-red-500 text-sm mt-1">Category is required.</div>
        </div>

        <div class="flex justify-end space-x-3 pt-4 border-t">
          <button type="button" routerLink="/books" class="px-4 py-2 border rounded hover:bg-gray-100">Cancel</button>
          <button type="submit" [disabled]="bookForm.invalid" class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50">{{ isEditMode ? 'Update Book' : 'Save Book' }}</button>
        </div>
      </form>
    </div>
  `
})
export class BookFormComponent {
  private fb = inject(FormBuilder);
  private bookService = inject(BookService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  isEditMode = false;
  bookId?: number;

  bookForm = this.fb.group({
    title: ['', Validators.required],
    author: ['', Validators.required],
    isbn: ['', Validators.required],
    category: ['', Validators.required],
    totalCopies: [1, [Validators.required, Validators.min(1)]]
  });

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.isEditMode = true;
        this.bookId = +id;
        const state = history.state as { book?: Book };
        if (state && state.book) {
          this.bookForm.patchValue(state.book);
        } else {
          // If no state book is found (page refresh), try to fetch from API
          this.bookService.getAll().subscribe(books => {
            const book = books.find(b => b.id === this.bookId);
            if (book) {
              this.bookForm.patchValue(book);
            }
          });
        }
      }
    });
  }

  onSubmit() {
    if (this.bookForm.valid) {
      if (this.isEditMode && this.bookId) {
        this.bookService.update({ id: this.bookId, ...this.bookForm.value } as any).subscribe({
          next: () => this.router.navigate(['/books']),
          error: (err: any) => alert('Error updating book: ' + err.message)
        });
      } else {
        this.bookService.create(this.bookForm.value as any).subscribe({
          next: () => this.router.navigate(['/books']),
          error: (err: any) => alert('Error saving book: ' + err.message)
        });
      }
    }
  }
}
