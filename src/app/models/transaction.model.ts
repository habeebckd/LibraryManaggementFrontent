export interface BorrowTransaction {
  id: number;
  bookId: number;
  memberId: number;
  borrowDate: string;
  expectedReturnDate: string;
  actualReturnDate: string | null;
  overdueDays: number;
  fine: number;
  status: 'Active' | 'Returned' | 'Overdue';
}

export interface BorrowRequest {
  bookId: number;
  memberId: number;
}

export interface ReturnRequest {
  transactionId: number;
}
