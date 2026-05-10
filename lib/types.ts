export type BookStatus = 'want_to_read' | 'reading' | 'read';
export type MovieStatus = 'want_to_watch' | 'watched';
export type SourceType = 'book' | 'movie' | 'other';

export interface Book {
  id: string;
  title: string;
  author?: string;
  status: BookStatus;
  rating?: number;
  notes?: string;
  created_at: string;
}

export interface Movie {
  id: string;
  title: string;
  director?: string;
  year?: number;
  status: MovieStatus;
  rating?: number;
  notes?: string;
  created_at: string;
}

export interface Recipe {
  id: string;
  title: string;
  category?: string;
  ingredients?: string;
  instructions?: string;
  created_at: string;
}

export interface Joke {
  id: string;
  content: string;
  created_at: string;
}

export interface Question {
  id: string;
  content: string;
  category?: string;
  created_at: string;
}

export interface Quote {
  id: string;
  content: string;
  author?: string;
  source?: string;
  source_type?: SourceType;
  created_at: string;
}
