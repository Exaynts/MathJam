import React, { useState, useEffect } from 'react';
import { useBookSearch } from '../../hooks/useBookSearch';
import { booksApi } from '../../api/books';
import { bookFavorites } from '../../storage/favorites';
import type { BookItem, BookSortOption } from '../../types/book';
import styles from '../../styles/pages/RecommendedBooksPage.module.scss';

/**
 * Отрисовать карточку книги с кнопкой избранного.
 */
const BookCard = ({
  book,
  isFavorite,
  onToggle,
}: {
  book: BookItem;
  isFavorite: boolean;
  onToggle: (id: string) => void;
}): React.JSX.Element => {
  const cover = booksApi.getCoverUrl(book.volumeInfo.imageLinks?.thumbnail);

  return (
    <article className={styles.bookCard}>
      <button
        className={`${styles.favoriteButton} ${isFavorite ? styles.favoriteButtonActive : ''}`}
        onClick={() => onToggle(book.id)}
        aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill={isFavorite ? 'currentColor' : 'none'} xmlns="http://www.w3.org/2000/svg">
          <path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      {cover && (
        <img className={styles.bookCover} src={cover} alt={book.volumeInfo.title} loading="lazy" />
      )}
      <div className={styles.bookBody}>
        <span className={styles.bookYear}>
          {book.volumeInfo.publishedDate?.slice(0, 4) ?? 'Year unknown'}
        </span>
        <h3 className={styles.bookTitle}>{book.volumeInfo.title}</h3>
        <p className={styles.bookAuthors}>
          {book.volumeInfo.authors?.slice(0, 3).join(', ') ?? 'Unknown author'}
        </p>
        {book.volumeInfo.averageRating && (
          <div className={styles.bookRating}>
            <span>★</span>
            <span>{book.volumeInfo.averageRating.toFixed(1)}</span>
          </div>
        )}
      </div>
    </article>
  );
};

/**
 * Отрисовать страницу с поиском, избранным и пагинацией книг.
 */
const RecommendedBooksPage = (): React.JSX.Element => {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<BookSortOption>('relevance');
  const [page, setPage] = useState(1);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => bookFavorites.getAll());
  const [favoriteBooks, setFavoriteBooks] = useState<BookItem[]>([]);

  const { state, refetch, totalPages } = useBookSearch(search, sort, page);

  // Сбросить страницу при смене запроса или сортировки
  useEffect(() => {
    setPage(1);
  }, [search, sort]);

  // Загрузить данные избранных книг по их id
  useEffect(() => {
    if (favoriteIds.length === 0) {
      setFavoriteBooks([]);
      return;
    }
    const controller = new AbortController();
    booksApi
      .getBooksByIds(favoriteIds, controller.signal)
      .then((books) => setFavoriteBooks(books))
      .catch(() => setFavoriteBooks([]));
    return () => controller.abort();
  }, [favoriteIds]);

  // Переключить статус избранного
  const toggleFavorite = (bookId: string): void => {
    bookFavorites.toggle(bookId);
    setFavoriteIds(bookFavorites.getAll());
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Recommended Books</h1>
        <div className={styles.favorites}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className={styles.favoritesCount}>{favoriteIds.length}</span>
        </div>
      </header>

      {/* Блок избранных книг */}
      {favoriteBooks.length > 0 && (
        <section className={styles.favoritesSection} aria-label="Favorite books">
          <h2 className={styles.favoritesTitle}>Favorite books</h2>
          <div className={styles.booksGrid}>
            {favoriteBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                isFavorite
                onToggle={toggleFavorite}
              />
            ))}
          </div>
        </section>
      )}

      <div className={styles.filters}>
        <input
          type="search"
          className={styles.searchInput}
          placeholder="Search books by title, author, or topic..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search books"
        />
        <select
          className={styles.sortSelect}
          value={sort}
          onChange={(e) => setSort(e.target.value as BookSortOption)}
          aria-label="Sort books"
        >
          <option value="relevance">By relevance</option>
          <option value="newest">Newest first</option>
        </select>
      </div>

      {state.status === 'idle' && (
        <div className={styles.state}>
          <p>Enter a search query to find books.</p>
        </div>
      )}

      {state.status === 'loading' && (
        <div className={styles.state} aria-busy="true">
          <div className={styles.spinner}></div>
          <p>Loading books...</p>
        </div>
      )}

      {state.status === 'error' && (
        <div className={`${styles.state} ${styles.stateError}`} role="alert">
          <p>Something went wrong: {state.error}</p>
          <button className={styles.retryButton} onClick={refetch}>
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
        <>
          <div className={styles.booksGrid}>
            {state.data.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                isFavorite={favoriteIds.includes(book.id)}
                onToggle={toggleFavorite}
              />
            ))}
          </div>

          {/* Пагинация */}
          {totalPages > 1 && (
            <nav className={styles.pagination} aria-label="Pagination">
              <button
                className={styles.pageButton}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
              >
                ← Previous
              </button>
              <span className={styles.pageInfo}>
                Page {page} of {totalPages}
              </span>
              <button
                className={styles.pageButton}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
              >
                Next →
              </button>
            </nav>
          )}
        </>
      )}
    </div>
  );
};

export default RecommendedBooksPage;