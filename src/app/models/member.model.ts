export interface Member {
  id: number;
  name: string;
  email: string;
  phone: string;
  membershipDate?: string;
  isActive?: boolean;
}

export interface MemberHistory {
  id: number;
  bookTitle: string;
  borrowDate: string;
  expectedReturnDate: string;
  actualReturnDate: string | null;
  status: 'Active' | 'Returned' | 'Overdue';
  overdueDays: number;
  fine: number;
}
