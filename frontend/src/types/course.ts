// Описать интерфейс курса
export interface Course {
  course_id: number;
  name: string;
  description?: string;
  price: number;
  rating: number;
  image?: string;
  category?: string;
  level?: string;
  author?: string;
  created_at?: string;
  updated_at?: string;
}

// Описать интерфейс ответа API со списком курсов (пагинация DRF)
export interface CourseListResponse {
  results: Course[];
  count: number;
  next: string | null;
  previous: string | null;
}

// Описать опции сортировки
export type SortOption = 'default' | 'price-asc' | 'price-desc' | 'rating' | 'name';

// Описать интерфейс фильтров курсов
export interface CourseFilters {
  search: string;
  category: string;
  level: string;
  sort: SortOption;
}