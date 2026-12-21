// Описать универсальный интерфейс ответа API
export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

// Описать интерфейс ошибки API
export interface ApiError {
  message: string;
  status?: number;
  code?: string;
}

// Описать состояние загрузки данных
export type DataState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: string }
  | { status: 'empty' };