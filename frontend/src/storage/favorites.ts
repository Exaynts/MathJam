/**
 * Создать типизированную обёртку над localStorage.
 */
class Storage<T> {
  // Объявить приватные поля
  private key: string;
  private defaultValue: T;

  constructor(key: string, defaultValue: T) {
    this.key = key;
    this.defaultValue = defaultValue;
  }

  // Получить данные из localStorage
  get(): T {
    try {
      const item = localStorage.getItem(this.key);
      return item ? (JSON.parse(item) as T) : this.defaultValue;
    } catch {
      return this.defaultValue;
    }
  }

  // Сохранить данные в localStorage
  set(value: T): void {
    localStorage.setItem(this.key, JSON.stringify(value));
  }

  // Удалить данные из localStorage
  remove(): void {
    localStorage.removeItem(this.key);
  }
}

/**
 * Создать класс для управления избранными книгами.
 */
class BookFavorites {
  // Создать экземпляр Storage
  private storage = new Storage<string[]>('book-favorites', []);

  // Получить все избранные книги
  getAll(): string[] {
    return this.storage.get();
  }

  // Проверить, есть ли книга в избранных
  has(key: string): boolean {
    return this.getAll().includes(key);
  }

  // Переключить статус избранного
  toggle(key: string): boolean {
    const current = this.getAll();
    const exists = current.includes(key);
    const next = exists ? current.filter((k) => k !== key) : [...current, key];
    this.storage.set(next);
    return !exists;
  }

  // Получить количество избранных
  count(): number {
    return this.getAll().length;
  }
}

// Экспортировать экземпляр
export const bookFavorites = new BookFavorites();