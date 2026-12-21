import type { BookItem } from '../types/book';

/**
 * Создать типизированную обёртку над localStorage.
 */
class Storage<T> {
  private key: string;
  private defaultValue: T;

  constructor(key: string, defaultValue: T) {
    this.key = key;
    this.defaultValue = defaultValue;
  }

  // Прочитать данные из localStorage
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
}

/**
 * Управлять избранными книгами, сохраняя целые объекты.
 */
class BookFavorites {
  private storage = new Storage<BookItem[]>('book-favorites', []);

  // Получить список избранных книг, отфильтровав старые записи-строки
  getAll(): BookItem[] {
    const items = this.storage.get();
    return Array.isArray(items)
      ? items.filter((b): b is BookItem => typeof b === 'object' && b !== null && 'id' in b && 'volumeInfo' in b)
      : [];
  }

  // Проверить, есть ли книга в избранных
  has(id: string): boolean {
    return this.getAll().some((book) => book.id === id);
  }

  // Переключить статус избранного
  toggle(book: BookItem): boolean {
    const current = this.getAll();
    const exists = current.some((b) => b.id === book.id);
    const next = exists
      ? current.filter((b) => b.id !== book.id)
      : [...current, book];
    this.storage.set(next);
    return !exists;
  }

  // Получить количество избранных
  count(): number {
    return this.getAll().length;
  }
}

export const bookFavorites = new BookFavorites();