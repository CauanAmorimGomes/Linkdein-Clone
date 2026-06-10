export interface User {
  id: string;
  name: string;
  headline: string;
  photoURL: string;
  coverURL?: string;
  email: string;
  location?: string;
  about?: string;
  connections?: number;
}

export interface Post {
  id: string;
  userId: string;
  userName: string;
  userPhoto: string;
  userHeadline: string;
  content: string;
  imageURL?: string;
  timestamp: number;
  likes: string[]; // Array de IDs de usuários que curtiram
  comments: Comment[];
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  userPhoto: string;
  content: string;
  timestamp: number;
}
