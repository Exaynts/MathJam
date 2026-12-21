import React, { useState, useEffect } from 'react';
import { useBookSearch } from '../../hooks/useBookSearch';
import { bookFavorites } from '../../storage/favorites';
import { openLibraryApi } from '../../api/openlibrary';
import type { Book, BookFilters } from '../../types/book';
import styles from '../../styles/pages/RecommendedBooksPage.module.scss';

/**
 * Отрисовать страницу с поиском и отображением книг.
 */
const RecommendedBooksPage = (): React.JSX.Element => {
  // Инициализировать фильтры с дефолтными значениями
  const [filters, setFilters] = useState<BookFilters>({
    search: '',
    sort: 'relevance',
  });
  const [favoritesCount, setFavoritesCount] = useState(0);

  // Использовать хук поиска книг
  const { state, setFilters: setSearchFilters } = useBookSearch(filters);

  // Обновить счётчик избранного при монтировании
  useEffect(() => {
    setFavoritesCount(bookFavorites.count());
  }, []);

  // Обработчик изменения поискового запроса
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFilters = { ...filters, search: e.target.value };
    setFilters(newFilters);
    setSearchFilters(newFilters);
  };

  // Обработчик изменения сортировки
  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newFilters = { ...filters, sort: e.target.value as BookSortOption };
    setFilters(newFilters);
    setSearchFilters(newFilters);
  };

  // Переключить статус избранного
  const toggleFavorite = (bookKey: string) => {
    bookFavorites.toggle(bookKey);
    setFavoritesCount(bookFavorites.count());
  };

  // Получить URL обложки книги
  const getCoverUrl = (book: Book): string => {
    if (book.cover_i) {
      return openLibraryApi.getCoverUrl(book.cover_i, 'M');
    }
    return '/images/book-placeholder.png'; // Заглушка
  };

  // Получить авторов книги
  const getAuthors = (book: Book): string => {
    if (book.author_name && book.author_name.length > 0) {
      return book.author_name.slice(0, 3).join(', ');
    }
    return 'Unknown author';
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Recommended Books</h1>
        <div className={styles.favorites}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className={styles.favoritesCount}>{favoritesCount}</span>
        </div>
      </header>

      {/* Панель поиска и фильтров */}
      <div className={styles.filters}>
        <input
          type="search"
          className={styles.searchInput}
          placeholder="Search books by title, author, or topic..."
          value={filters.search}
          onChange={handleSearchChange}
          aria-label="Search books"
        />
        <select
          className={styles.sortSelect}
          value={filters.sort}
          onChange={handleSortChange}
          aria-label="Sort books"
        >
          <option value="relevance">By relevance</option>
          <option value="newest">Newest first</option>
          <option value="rating">By rating</option>
          <option value="title">By title</option>
        </select>
      </div>

      {/* Состояния UI */}
      {state.status === 'loading' && (
        <div className={styles.state}>
          <div className={styles.spinner}></div>
          <p>Loading books...</p>
        </div>
      )}

      {state.status === 'error' && (
        <div className={`${styles.state} ${styles.stateError}`}>
          <p>Something went wrong: {state.error}</p>
          <button
            className={styles.retryButton}
            onClick={() => setSearchFilters(filters)}
          >
            Retry
          </button>
        </div>
      )}

      {state.status === 'empty' && (
        <div className={`${styles.state} ${styles.stateEmpty}`}>
          <p>No books found. Try a different search query.</p>
        </div>
      )}

      {state.status === 'success' && (
        <div className={styles.booksGrid}>
          {state.data.map((book) => {
            const isFavorite = bookFavorites.has(book.key);
            return (
              <article key={book.key} className={styles.bookCard}>
                <button
                  className={`${styles.favoriteButton} ${isFavorite ? styles.favoriteButtonActive : ''}`}
                  onClick={() => toggleFavorite(book.key)}
                  aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill={isFavorite ? 'currentColor' : 'none'} xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                <img
                  className={styles.bookCover}
                  src={getCoverUrl(book)}
                  alt={book.title}
                  loading="lazy"
                />
                <div className={styles.bookBody}>
                  <span className={styles.bookYear}>
                    {book.first_publish_year || 'Year unknown'}
                  </span>
                  <h3 className={styles.bookTitle}>{book.title}</h3>
                  <p className={styles.bookAuthors}>{getAuthors(book)}</p>
                  {book.rating_average && (
                    <div className={styles.bookRating}>
                      <span>★</span>
                      <span>{book.rating_average.toFixed(1)}</span>
                      {book.rating_count && <span>({book.rating_count})</span>}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default RecommendedBooksPage;