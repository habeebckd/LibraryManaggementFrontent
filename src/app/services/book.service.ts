import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Book } from '../models/book.model';

@Injectable({ providedIn: 'root' })
export class BookService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5081/api/books';

  getAll(): Observable<Book[]> {
    return this.http.get<Book[]>(this.apiUrl);
  }

  search(searchTerm: string, page: number = 1, pageSize: number = 10): Observable<{ items: Book[], total: number, page: number, pageSize: number }> {
    let params = new HttpParams()
      .set('SearchTerm', searchTerm)
      .set('Page', page.toString())
      .set('PageSize', pageSize.toString());
    return this.http.get<{ items: Book[], total: number, page: number, pageSize: number }>(`${this.apiUrl}/search`, { params });
  }

  create(book: Partial<Book>): Observable<{ id: number }> {
    return this.http.post<{ id: number }>(this.apiUrl, book);
  }

  update(book: Book): Observable<void> {
    return this.http.put<void>(this.apiUrl, book);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
