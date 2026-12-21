import { useState, useEffect } from 'react';

/**
 * Создать хук для debounce значения.
 */
export function useDebounce<T>(value: T, delay: number): T {
  // Объявить состояние для debounce-значения
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // Установить таймер для обновления значения
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Очистить таймер при размонтировании или изменении value
    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  // Вернуть debounce-значение
  return debouncedValue;
}