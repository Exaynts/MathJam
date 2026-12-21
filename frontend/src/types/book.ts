// Описать блок информации о томе из Google Books API
export interface VolumeInfo {
  title: string;
  subtitle?: string;
  authors?: string[];
  publisher?: string;
  publishedDate?: string;
  description?: string;
  pageCount?: number;
  averageRating?: number;
  ratingsCount?: number;
  language?: string;
  imageLinks?: {
    smallThumbnail?: string;
    thumbnail?: string;
  };
}

// Описать элемент результата поиска книг
export interface BookItem {
  id: string;
  volumeInfo: VolumeInfo;
}

// Описать ответ поиска книг
export interface BookSearchResponse {
  kind?: string;
  totalItems: number;
  items?: BookItem[];
}

// Описать опции сортировки книг
export type BookSortOption = 'relevance' | 'newest';