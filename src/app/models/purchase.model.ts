export interface PurchaseOrderRequest {
    bookId: number;
    memberId: number;
}

export interface PurchaseOrderResponse {
    purchaseId: number;
    razorpayOrderId: string;
    amount: number;
    currency: string;
}

export interface PaymentVerificationRequest {
    purchaseId: number;
    razorpayOrderId: string;
    razorpayPaymentId: string;
    razorpaySignature: string;
}

export interface PaymentVerificationResponse {
    message: string;
    purchaseId: number;
}
