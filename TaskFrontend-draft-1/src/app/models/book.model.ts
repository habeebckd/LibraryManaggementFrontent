export interface Book {
  id: number;
  title: string;
  author: string;
  isbn: string;
  category: string;
  totalCopies: number;
  availableCopies?: number;
}

export interface PaginatedBooksResponse {
  items: Book[];
  total: number;
  page: number;
  pageSize: number;
}

export interface CreateBookRequest {
  title: string;
  author: string;
  isbn: string;
  category: string;
  totalCopies: number;
}

export interface UpdateBookRequest extends CreateBookRequest {
  id: number;
}
