export interface Member {
  id: number;
  name: string;
  email: string;
  phone: string;
  membershipDate?: string;
  isActive?: boolean;
}

export interface RegisterMemberRequest {
  name: string;
  email: string;
  phone: string;
}

export interface MemberHistory {
  id: number;
  bookTitle: string;
  borrowDate: string;
  expectedReturnDate: string;
  actualReturnDate: string | null;
  status: string;
  overdueDays: number;
  fine: number;
}
