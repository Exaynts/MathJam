import { useCallback, useEffect, useState } from 'react';
import { booksApi, PAGE_SIZE } from '../api/books';
import { HttpError } from '../api/client';
import { useDebounce } from './useDebounce';
import type { BookItem, BookSortOption } from '../types/book';
import type { DataState } from '../types/api';

/**
 * Искать книги по запросу с debounce, кэшем, пагинацией и отменой запроса.
 */
export function useBookSearch(query: string, sort: BookSortOption, page: number) {
  const debouncedQuery = useDebounce(query, 1000);
  const [state, setState] = useState<DataState<BookItem[]>>({ status: 'idle' });
  const [totalItems, setTotalItems] = useState(0);
  const [retryToken, setRetryToken] = useState(0);

  // Сформировать функцию принудительного повторного запроса
  const refetch = useCallback(() => {
    booksApi.invalidate(debouncedQuery, sort, page);
    setRetryToken((t) => t + 1);
  }, [debouncedQuery, sort, page]);

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setState({ status: 'idle' });
      return;
    }

    setState({ status: 'loading' });
    const controller = new AbortController();

    booksApi
      .searchBooks(debouncedQuery, sort, page, controller.signal)
      .then((response) => {
        if (controller.signal.aborted) return;
        const items = response.items ?? [];
        setTotalItems(response.totalItems ?? 0);
        setState(items.length > 0 ? { status: 'success', data: items } : { status: 'empty' });
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        if (error instanceof HttpError && error.status === 429) {
          setState({ status: 'error', error: 'Too many requests. Please wait a minute and retry.' });
          return;
        }
        const message = error instanceof Error ? error.message : 'Unknown error';
        setState({ status: 'error', error: message });
      });

    return () => controller.abort();
  }, [debouncedQuery, sort, page, retryToken]);

  // Рассчитать число страниц
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));

  return { state, refetch, totalPages };
}