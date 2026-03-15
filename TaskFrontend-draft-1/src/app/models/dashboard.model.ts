export interface DashboardSummary {
  totalBooks: number;
  totalMembers: number;
  currentlyBorrowed: number;
  overdueCount: number;
  topBooks: TopBook[];
  overdueBooks: OverdueBook[];
}

export interface TopBook {
  title: string;
  borrowCount: number;
}

export interface OverdueBook {
  transactionId: number;
  bookTitle: string;
  memberName: string;
  memberEmail: string;
  memberPhone: string;
  overdueDays: number;
  fine: number;
}
