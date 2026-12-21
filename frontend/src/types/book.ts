// Описать интерфейс книги из Open Library API
export interface Book {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
  rating_average?: number;
  rating_count?: number;
  language?: string[];
  subject?: string[];
  isbn?: string[];
}

// Описать интерфейс ответа поиска книг
export interface BookSearchResponse {
  numFound: number;
  start: number;
  docs: Book[];
}

// Описать опции сортировки книг
export type BookSortOption = 'relevance' | 'newest' | 'rating' | 'title';

// Описать интерфейс фильтров книг
export interface BookFilters {
  search: string;
  yearFrom?: number;
  yearTo?: number;
  language?: string;
  sort: BookSortOption;
}