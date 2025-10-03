import { DogBreed } from '@/types';

export const mockDogBreeds: DogBreed[] = [
  {
    id: 'user-dog-hero',
    name: {
      th: 'สุนัขโปรดของคุณ',
      en: 'Your Favorite Dog'
    },
    description: {
      th: 'นี่คือสุนัขที่คุณให้มา สุนัขที่น่ารักและพิเศษ (ข้อมูลตัวอย่าง)',
      en: 'This is the dog you provided - a special and adorable dog (sample data)'
    },
    characteristics: {
      size: 'medium',
      temperament: ['friendly', 'intelligent', 'active', 'loyal'],
      grooming: 'Weekly brushing',
      exercise: 'Daily walks and playtime',
      lifespan: '10-15 years'
    },
    images: {
      main: '/images/breeds/user-dog-hero.png',
      gallery: [
        '/images/breeds/user-dog-hero.png',
        'https://images.unsplash.com/photo-1583337134248-00d3cd6b6c73?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop'
      ]
    },
    origin: 'Thailand',
    popularity: 100
  },
  {
    id: 'golden-retriever',
    name: {
      th: 'โกลเดน รีทรีฟเวอร์',
      en: 'Golden Retriever'
    },
    description: {
      th: 'สุนัขพันธุ์โกลเดน รีทรีฟเวอร์เป็นสุนัขที่เป็นมิตรและฉลาด (ข้อมูลตัวอย่าง)',
      en: 'Golden Retrievers are friendly and intelligent dogs (sample data)'
    },
    characteristics: {
      size: 'large',
      temperament: ['friendly', 'intelligent', 'devoted'],
      grooming: 'Regular brushing',
      exercise: 'Daily exercise needed',
      lifespan: '10-12 years'
    },
    images: {
      main: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop',
      gallery: [
        'https://images.unsplash.com/photo-1583337134248-00d3cd6b6c73?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1589941013453-ec89f33d5a3b?w=400&h=300&fit=crop'
      ]
    },
    origin: 'Scotland',
    popularity: 95
  },
  {
    id: 'labrador',
    name: {
      th: 'แลบราดอร์ รีทรีฟเวอร์',
      en: 'Labrador Retriever'
    },
    description: {
      th: 'สุนัขพันธุ์แลบราดอร์เป็นสุนัขที่เป็นมิตรและฉลาด (ข้อมูลตัวอย่าง)',
      en: 'Labrador Retrievers are friendly and intelligent dogs (sample data)'
    },
    characteristics: {
      size: 'large',
      temperament: ['outgoing', 'active', 'loyal'],
      grooming: 'Weekly brushing',
      exercise: 'High exercise needs',
      lifespan: '10-14 years'
    },
    images: {
      main: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop',
      gallery: [
        'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1589941013453-ec89f33d5a3b?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1583337134248-00d3cd6b6c73?w=400&h=300&fit=crop'
      ]
    },
    origin: 'Canada',
    popularity: 98
  },
  {
    id: 'german-shepherd',
    name: {
      th: 'เยอรมัน เชเพิร์ด',
      en: 'German Shepherd'
    },
    description: {
      th: 'สุนัขพันธุ์เยอรมัน เชเพิร์ดเป็นสุนัขที่ฉลาดและภักดี (ข้อมูลตัวอย่าง)',
      en: 'German Shepherds are intelligent and loyal dogs (sample data)'
    },
    characteristics: {
      size: 'large',
      temperament: ['confident', 'courageous', 'smart'],
      grooming: 'Regular brushing needed',
      exercise: 'High exercise requirements',
      lifespan: '9-13 years'
    },
    images: {
      main: 'https://images.unsplash.com/photo-1589941013453-ec89f33d5a3b?w=400&h=300&fit=crop',
      gallery: [
        'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop'
      ]
    },
    origin: 'Germany',
    popularity: 92
  }
];

export const getMockBreeds = () => mockDogBreeds;
export const getMockBreedById = (id: string) => mockDogBreeds.find(breed => breed.id === id);