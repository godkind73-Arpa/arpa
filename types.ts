
export interface Todo {
  id: number;
  userId: number;
  title: string;
  completed: boolean;
  isFavorite?: boolean;
}

export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
  isFavorite?: boolean;
}

export interface NewItem {
  title: string;
  body?: string;
}
