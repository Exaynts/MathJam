/**
 * Выполнить fetch-запрос с проверкой ответа и приведением типа.
 */
export async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  // Установить Content-Type только для запросов с телом, чтобы не провоцировать CORS-preflight на GET
  const headers: HeadersInit = options.body
    ? { 'Content-Type': 'application/json', ...options.headers }
    : { ...options.headers };

  const response = await fetch(url, { ...options, headers });

  // Проверить HTTP-статус, так как fetch не отклоняет промис при ошибках
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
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