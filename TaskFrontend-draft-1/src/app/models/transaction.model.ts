export interface BorrowTransaction {
  id: number;
  bookId: number;
  memberId: number;
  borrowDate: string;
  expectedReturnDate: string;
  actualReturnDate: string | null;
  overdueDays: number;
  fine: number;
  status: string;
}

export interface BorrowRequest {
  bookId: number;
  memberId: number;
}

export interface BorrowResponse {
  transactionId: number;
  message: string;
}

export interface ReturnRequest {
  transactionId: number;
}

export interface ReturnResponse {
  overdueDays: number;
  fine: number;
  message: string;
}
