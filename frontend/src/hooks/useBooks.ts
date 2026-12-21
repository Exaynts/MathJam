import { useEffect, useState } from 'react';
import { booksApi } from '../api/books';
import { HttpError } from '../api/client';
import type { BookItem } from '../types/book';
import type { DataState } from '../types/api';

/**
 * Загрузить книги по точному запросу без debounce (для виджета курса).
 */
export function useBooks(query: string): DataState<BookItem[]> {
  const [state, setState] = useState<DataState<BookItem[]>>({ status: 'idle' });

  useEffect(() => {
    if (!query.trim()) {
      setState({ status: 'idle' });
      return;
    }

    setState({ status: 'loading' });
    const controller = new AbortController();

    booksApi
      .searchBooks(query, 'relevance', controller.signal)
      .then((response) => {
        if (controller.signal.aborted) return;
        const items = response.items ?? [];
        setState(items.length > 0 ? { status: 'success', data: items } : { status: 'empty' });
      })
    booksApi.searchBooks(query, 'relevance', 1, controller.signal)
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        if (error instanceof HttpError && error.status === 429) {
          setState({ status: 'error', error: 'Too many requests' });
          return;
        }
        const message = error instanceof Error ? error.message : 'Unknown error';
        setState({ status: 'error', error: message });
      });

    return () => controller.abort();
  }, [query]);

  return state;
}