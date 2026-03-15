import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Book, PaginatedBooksResponse, CreateBookRequest, UpdateBookRequest } from '../models/book.model';

@Injectable({ providedIn: 'root' })
export class BookService {
  private http = inject(HttpClient);
  private apiUrl = 'https://localhost:7062/api/books';

  getAll(): Observable<Book[]> {
    return this.http.get<Book[]>(this.apiUrl);
  }

  search(searchTerm: string, page: number = 1, pageSize: number = 10): Observable<PaginatedBooksResponse> {
    let params = new HttpParams()
      .set('searchTerm', searchTerm)
      .set('page', page.toString())
      .set('pageSize', pageSize.toString());
    return this.http.get<PaginatedBooksResponse>(`${this.apiUrl}/search`, { params });
  }

  create(book: CreateBookRequest): Observable<{ id: number }> {
    return this.http.post<{ id: number }>(this.apiUrl, book);
  }

  update(book: UpdateBookRequest): Observable<void> {
    return this.http.put<void>(this.apiUrl, book);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
