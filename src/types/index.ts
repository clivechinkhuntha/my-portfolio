
// src/types/index.ts
export interface Project {
  _id?: string;
  title: string;
  description: string;
  content: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  imageUrl?: string;
  status: 'draft' | 'published';
  slug: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}