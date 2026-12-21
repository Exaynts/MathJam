// Импортировать методы клиента
import { get } from './client';
// Импортировать типы
import type { BookSearchResponse, BookSortOption } from '../types/book';

// Определить базовый URL Google Books API
const BASE_URL = 'https://www.googleapis.com/books/v1';

// Описать методы работы с API книг
export const booksApi = {
  // Найти книги по запросу с сортировкой и отменой
  searchBooks: (
    query: string,
    sort: BookSortOption = 'relevance',
    signal?: AbortSignal
  ): Promise<BookSearchResponse> => {
    const params: Record<string, string> = {
      q: query,
      maxResults: '20',
    };
    if (sort === 'newest') {
      params.orderBy = 'newest';
    }
    return get<BookSearchResponse>(`${BASE_URL}/volumes`, params, signal);
  },

  // Нормализовать URL обложки: поднять протокол и увеличить размер
  getCoverUrl: (url?: string): string | null => {
    if (!url) return null;
    return url.replace(/^http:/, 'https:').replace('zoom=1', 'zoom=3');
  },
};