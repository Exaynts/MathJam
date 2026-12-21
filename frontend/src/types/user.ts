// Описать интерфейс пользователя
export interface User {
  id: number;
  username: string;
  email: string;
  first_name?: string;
  last_name?: string;
  is_staff?: boolean;
  date_joined?: string;
}

// Описать интерфейс ответа авторизации
export interface AuthResponse {
  token: string;
  user: User;
}

// Описать интерфейс профиля
export interface Profile extends User {
  bio?: string;
  avatar?: string;
}