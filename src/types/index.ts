// src/types/index.ts
export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Politik' | 'Keuangan' | 'Publik' | 'Teknologi';
  author: string;
  date: string;
  imageUrl: string;
}