// Описать ошибку запроса с HTTP-статусом
export class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'HttpError';
  }
}

// Объявить счётчик запросов для отладки
let requestCount = 0;
let lastResetTime = Date.now();

/**
 * Выполнить fetch-запрос с проверкой ответа и приведением типа.
 */
export async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  // Увеличить счётчик запросов
  requestCount++;

  // Сбросить счётчик каждую минуту
  if (Date.now() - lastResetTime > 60000) {
    requestCount = 1;
    lastResetTime = Date.now();
  }

  // Вывести в консоль номер запроса и URL
  console.log(`[API] Request #${requestCount} (last 60s): ${url}`);

  // Установить Content-Type только для запросов с телом
  const headers: HeadersInit = options.body
    ? { 'Content-Type': 'application/json', ...options.headers }
    : { ...options.headers };

  const response = await fetch(url, { ...options, headers });

  // Проверить HTTP-статус
  if (!response.ok) {
    throw new HttpError(response.status, `HTTP ${response.status}: ${response.statusText}`);
  }

  return (await response.json()) as T;
}

/**
 * Выполнить GET-запрос с query-параметрами и поддержкой отмены.
 */
export function get<T>(
  url: string,
  params?: Record<string, string>,
  signal?: AbortSignal
): Promise<T> {
  const query = params ? `?${new URLSearchParams(params).toString()}` : '';
  return request<T>(`${url}${query}`, { method: 'GET', signal });
}