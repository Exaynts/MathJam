// Импортировать методы API
import { get } from './client';
// Импортировать типы
import type { BookSearchResponse, BookFilters } from '../types/book';

// Определить базовый URL Open Library API
const BASE_URL = 'https://openlibrary.org';

/**
 * Получить список книг по поисковому запросу.
 */
export const openLibraryApi = {
  // Поиск книг
  searchBooks: (filters: BookFilters): Promise<BookSearchResponse> => {
    // Сформировать параметры запроса
    const params: Record<string, string> = {
      q: filters.search,
      limit: '20',
      offset: '0',
    };

    // Добавить фильтр по языку
    if (filters.language) {
      params.language = filters.language;
    }

    // Выполнить запрос
    return get<BookSearchResponse>(`${BASE_URL}/search.json`, params);
  },

  // Получить детали книги по ключу
  getBookDetails: (key: string): Promise<unknown> => {
    return get<unknown>(`${BASE_URL}${key}.json`);
  },

  // Получить URL обложки книги
  getCoverUrl: (coverId: number, size: 'S' | 'M' | 'L' = 'M'): string => {
    return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
  },
};