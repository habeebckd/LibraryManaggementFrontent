import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
    PurchaseOrderRequest,
    PurchaseOrderResponse,
    PaymentVerificationRequest,
    PaymentVerificationResponse
} from '../models/purchase.model';

@Injectable({ providedIn: 'root' })
export class PurchaseService {
    private http = inject(HttpClient);
    private apiUrl = 'http://localhost:5081/api/purchases';

    createOrder(request: PurchaseOrderRequest): Observable<PurchaseOrderResponse> {
        return this.http.post<PurchaseOrderResponse>(`${this.apiUrl}/create-order`, request);
    }

    verifyPayment(request: PaymentVerificationRequest): Observable<PaymentVerificationResponse> {
        return this.http.post<PaymentVerificationResponse>(`${this.apiUrl}/verify-payment`, request);
    }
}
