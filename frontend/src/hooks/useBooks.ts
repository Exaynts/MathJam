import { useEffect, useState } from 'react';
import { booksApi } from '../api/books';
import { HttpError } from '../api/client';
import { useDebounce } from './useDebounce';
import type { BookItem } from '../types/book';
import type { DataState } from '../types/api';

/**
 * Загрузить книги по точному запросу с debounce (для виджета курса).
 */
export function useBooks(query: string): DataState<BookItem[]> {
  const debouncedQuery = useDebounce(query, 500); // Добавить debounce
  const [state, setState] = useState<DataState<BookItem[]>>({ status: 'idle' });

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setState({ status: 'idle' });
      return;
    }

    setState({ status: 'loading' });
    const controller = new AbortController();

    booksApi
      .searchBooks(debouncedQuery, 'relevance', 1, controller.signal)
      .then((response) => {
        if (controller.signal.aborted) return;
        const items = response.items ?? [];
        setState(items.length > 0 ? { status: 'success', data: items } : { status: 'empty' });
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        if (error instanceof HttpError && error.status === 429) {
          setState({ status: 'error', error: 'Too many requests' });
          return;
        }
        if (error instanceof HttpError && error.status === 400) {
          setState({ status: 'empty' }); // Bad Request = нет результатов
          return;
        }
        const message = error instanceof Error ? error.message : 'Unknown error';
        setState({ status: 'error', error: message });
      });

    return () => controller.abort();
  }, [debouncedQuery]);

  return state;
}