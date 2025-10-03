export interface DogBreed {
  id: string;
  name: {
    th: string;
    en: string;
  };
  description: {
    th: string;
    en: string;
  };
  characteristics: {
    size: 'small' | 'medium' | 'large';
    temperament: string[];
    grooming: string;
    exercise: string;
    lifespan: string;
  };
  images: {
    main: string;
    gallery: string[];
  };
  origin: string;
  popularity: number;
}

export interface CareArticle {
  id: string;
  title: {
    th: string;
    en: string;
  };
  content: {
    th: string;
    en: string;
  };
  category: 'health' | 'training' | 'nutrition' | 'general';
  author: string;
  publishDate: string;
  readTime: number;
  tags: string[];
  featuredImage?: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  title: {
    th: string;
    en: string;
  };
  breed?: string;
  category: string;
  tags: string[];
  photographer?: string;
  featured: boolean;
}

export type Language = 'th' | 'en';