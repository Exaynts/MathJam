import { useEffect, useState } from 'react';
import { booksApi } from '../api/books';
import { useDebounce } from './useDebounce';
import type { BookItem, BookSortOption } from '../types/book';
import type { DataState } from '../types/api';

/**
 * Искать книги по запросу с debounce и отменой предыдущего запроса.
 */
export function useBookSearch(query: string, sort: BookSortOption): DataState<BookItem[]> {
  const debouncedQuery = useDebounce(query, 300);
  const [state, setState] = useState<DataState<BookItem[]>>({ status: 'idle' });

  useEffect(() => {
    // Пропустить пустой запрос
    if (!debouncedQuery.trim()) {
      setState({ status: 'idle' });
      return;
    }

    setState({ status: 'loading' });
    const controller = new AbortController();

    booksApi
      .searchBooks(debouncedQuery, sort, controller.signal)
      .then((response) => {
        if (controller.signal.aborted) return;
        const items = response.items ?? [];
        setState(items.length > 0 ? { status: 'success', data: items } : { status: 'empty' });
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        const message = error instanceof Error ? error.message : 'Unknown error';
        setState({ status: 'error', error: message });
      });

    // Отменить предыдущий запрос при смене строки поиска
    return () => controller.abort();
  }, [debouncedQuery, sort]);

  return state;
}