// Импортировать типы
import type { ApiError } from '../types/api';

/**
 * Создать универсальную обёртку над Fetch API с типизацией.
 */
export async function request<T>(
  url: string,
  options: RequestInit = {}
): Promise<T> {
  // Создать AbortController для отмены запроса
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 секунд таймаут

  try {
    // Выполнить fetch-запрос
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    // Проверить успешность ответа
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    // Парсить JSON
    const data: T = await response.json();
    return data;
  } catch (error) {
    // Обработать ошибку отмены
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new Error('Request was cancelled');
    }

    // Обработать другие ошибки
    const message = error instanceof Error ? error.message : 'Unknown error';
    throw new Error(message);
  } finally {
    // Очистить таймаут
    clearTimeout(timeoutId);
  }
}

/**
 * Создать GET-запрос с типизацией.
 */
export function get<T>(url: string, params?: Record<string, string>): Promise<T> {
  // Добавить query-параметры
  const queryString = params
    ? '?' + new URLSearchParams(params).toString()
    : '';
  return request<T>(`${url}${queryString}`);
}