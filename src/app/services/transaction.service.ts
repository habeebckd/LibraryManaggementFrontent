import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BorrowTransaction, BorrowRequest, ReturnRequest } from '../models/transaction.model';

@Injectable({ providedIn: 'root' })
export class TransactionService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5081/api/transactions';

  getAll(): Observable<BorrowTransaction[]> {
    return this.http.get<BorrowTransaction[]>(this.apiUrl);
  }

  borrow(request: BorrowRequest): Observable<{ transactionId: number, message: string }> {
    return this.http.post<{ transactionId: number, message: string }>(`${this.apiUrl}/borrow`, request);
  }

  returnBook(request: ReturnRequest): Observable<{ overdueDays: number, fine: number, message: string }> {
    return this.http.post<{ overdueDays: number, fine: number, message: string }>(`${this.apiUrl}/return`, request);
  }
}
