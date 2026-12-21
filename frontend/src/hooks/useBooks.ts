import { useState, useEffect } from 'react';
// Импортировать API
import { openLibraryApi } from '../api/openlibrary';
// Импортировать типы
import type { Book, BookFilters } from '../types/book';
import type { DataState } from '../types/api';

/**
 * Создать хук для загрузки списка книг.
 */
export function useBooks(initialFilters: BookFilters) {
  // Объявить состояние данных
  const [state, setState] = useState<DataState<Book[]>>({ status: 'idle' });
  // Объявить состояние фильтров
  const [filters, setFilters] = useState<BookFilters>(initialFilters);

  useEffect(() => {
    // Пропустить пустой поиск
    if (!filters.search.trim()) {
      setState({ status: 'idle' });
      return;
    }

    // Установить состояние загрузки
    setState({ status: 'loading' });

    // Создать AbortController для отмены запроса
    const controller = new AbortController();

    // Загрузить книги
    const loadBooks = async () => {
      try {
        const response = await openLibraryApi.searchBooks(filters);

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

    loadBooks();

    // Очистить при размонтировании
    return () => {
      controller.abort();
    };
  }, [filters]);

  // Вернуть состояние и методы
  return {
    state,
    filters,
    setFilters,
  };
}