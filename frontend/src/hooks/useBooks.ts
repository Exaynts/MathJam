import { useEffect, useState } from 'react';
import { booksApi } from '../api/books';
import type { BookItem } from '../types/book';
import type { DataState } from '../types/api';

/**
 * Загрузить книги по точному запросу без debounce (для виджета курса).
 */
export function useBooks(query: string): DataState<BookItem[]> {
  const [state, setState] = useState<DataState<BookItem[]>>({ status: 'idle' });

  useEffect(() => {
    // Пропустить пустой запрос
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
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        const message = error instanceof Error ? error.message : 'Unknown error';
        setState({ status: 'error', error: message });
      });

    // Отменить запрос при размонтировании
    return () => controller.abort();
  }, [query]);

  return state;
}