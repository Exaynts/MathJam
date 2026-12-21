// Импортировать методы клиента
import { get } from './client';
// Импортировать типы
import type { BookItem, BookSearchResponse, BookSortOption } from '../types/book';

// Определить базовый URL Google Books API
const BASE_URL = 'https://www.googleapis.com/books/v1';
// Определить размер страницы выдачи
export const PAGE_SIZE = 12;
// Определить ключ и время жизни кэша в sessionStorage
const CACHE_KEY = 'books-search-cache';
const CACHE_TTL = 5 * 60 * 1000;

interface CacheEntry {
  data: BookSearchResponse;
  timestamp: number;
}
type SearchCache = Record<string, CacheEntry>;

const readCache = (): SearchCache => {
  try {
    return JSON.parse(sessionStorage.getItem(CACHE_KEY) || '{}') as SearchCache;
  } catch {
    return {};
  }
};

const writeCache = (cache: SearchCache): void => {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch {
    // Игнорировать переполнение хранилища
  }
};

const inFlight = new Map<string, Promise<BookSearchResponse>>();

export const booksApi = {
  // Собрать ключ кэша из параметров запроса
  buildKey: (query: string, sort: BookSortOption, page: number): string =>
    `${sort}::${page}::${query.trim().toLowerCase()}`,

  // Найти книги по запросу с пагинацией и отменой
  searchBooks: (
    query: string,
    sort: BookSortOption = 'relevance',
    page: number = 1,
    signal?: AbortSignal
  ): Promise<BookSearchResponse> => {
    const key = booksApi.buildKey(query, sort, page);

    const cache = readCache();
    const cached = cache[key];
    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
      return Promise.resolve(cached.data);
    }

    const pending = inFlight.get(key);
    if (pending) return pending;

    const params: Record<string, string> = {
      q: query,
      maxResults: String(PAGE_SIZE),
      startIndex: String((page - 1) * PAGE_SIZE),
    };
    if (import.meta.env.VITE_GOOGLE_BOOKS_KEY) {
      params.key = import.meta.env.VITE_GOOGLE_BOOKS_KEY;
    }
    if (sort === 'newest') params.orderBy = 'newest';

    const promise = get<BookSearchResponse>(`${BASE_URL}/volumes`, params, signal)
      .then((response) => {
        const nextCache = readCache();
        nextCache[key] = { data: response, timestamp: Date.now() };
        writeCache(nextCache);
        return response;
      })
      .finally(() => {
        inFlight.delete(key);
      });

    inFlight.set(key, promise);
    return promise;
  },

  // Загрузить книги по списку id (для блока избранного)
  getBooksByIds: (ids: string[], signal?: AbortSignal): Promise<BookItem[]> => {
    return Promise.allSettled(
      ids.map((id) => get<BookItem>(`${BASE_URL}/volumes/${id}`, undefined, signal))
    ).then((results) =>
      results
        .filter((r): r is PromiseFulfilledResult<BookItem> => r.status === 'fulfilled')
        .map((r) => r.value)
    );
  },

  // Очистить кэш для конкретного запроса (для повторной попытки)
  invalidate: (query: string, sort: BookSortOption, page: number): void => {
    const cache = readCache();
    delete cache[booksApi.buildKey(query, sort, page)];
    writeCache(cache);
  },

  // Нормализовать URL обложки: поднять протокол и увеличить размер
  getCoverUrl: (url?: string): string | null => {
    if (!url) return null;
    return url.replace(/^http:/, 'https:').replace('zoom=1', 'zoom=3');
  },
};