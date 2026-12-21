/**
 * Создать типизированную функцию debounce.
 */
export function debounce<T extends (...args: unknown[]) => void>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  // Объявить переменную для таймера
  let timeoutId: ReturnType<typeof setTimeout>;

  // Вернуть обёрнутую функцию
  return (...args: Parameters<T>) => {
    // Очистить предыдущий таймер
    clearTimeout(timeoutId);
    // Установить новый таймер
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}