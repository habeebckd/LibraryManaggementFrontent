import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BorrowTransaction, BorrowRequest, ReturnRequest, BorrowResponse, ReturnResponse } from '../models/transaction.model';

@Injectable({ providedIn: 'root' })
export class TransactionService {
  private http = inject(HttpClient);
  private apiUrl = 'https://localhost:7062/api/transactions';

  getAll(): Observable<BorrowTransaction[]> {
    return this.http.get<BorrowTransaction[]>(this.apiUrl);
  }

  borrow(request: BorrowRequest): Observable<BorrowResponse> {
    return this.http.post<BorrowResponse>(`${this.apiUrl}/borrow`, request);
  }

  returnBook(request: ReturnRequest): Observable<ReturnResponse> {
    return this.http.post<ReturnResponse>(`${this.apiUrl}/return`, request);
  }
}
