import { useState, useEffect } from 'react';
// Импортировать API
import { openLibraryApi } from '../api/openlibrary';
// Импортировать хук debounce
import { useDebounce } from './useDebounce';
// Импортировать типы
import type { Book, BookFilters } from '../types/book';
import type { DataState } from '../types/api';

/**
 * Создать хук для поиска книг с debounce и AbortController.
 */
export function useBookSearch(initialFilters: BookFilters) {
  // Объявить состояние фильтров
  const [filters, setFilters] = useState<BookFilters>(initialFilters);
  // Объявить состояние данных
  const [state, setState] = useState<DataState<Book[]>>({ status: 'idle' });

  // Создать debounce для поискового запроса
  const debouncedSearch = useDebounce(filters.search, 300);

  useEffect(() => {
    // Пропустить пустой поиск
    if (!debouncedSearch.trim()) {
      setState({ status: 'empty' });
      return;
    }

    // Установить состояние загрузки
    setState({ status: 'loading' });

    // Создать AbortController для отмены запроса
    const controller = new AbortController();

    // Выполнить поиск книг
    const searchBooks = async () => {
      try {
        const response = await openLibraryApi.searchBooks({
          ...filters,
          search: debouncedSearch,
        });

        // Проверить, не отменён ли запрос
        if (controller.signal.aborted) return;

        // Проверить наличие результатов
        if (response.docs.length === 0) {
          setState({ status: 'empty' });
        } else {
          setState({ status: 'success', data: response.docs });
        }
      } catch (error) {
        // Проверить, не отменён ли запрос
        if (controller.signal.aborted) return;

        // Обработать ошибку
        const message = error instanceof Error ? error.message : 'Unknown error';
        setState({ status: 'error', error: message });
      }
    };

    searchBooks();

    // Очистить при размонтировании
    return () => {
      controller.abort();
    };
  }, [debouncedSearch, filters]);

  // Вернуть состояние и методы
  return {
    state,
    filters,
    setFilters,
  };
}