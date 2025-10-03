import { GalleryImage } from '@/types';

export const mockGalleryImages: GalleryImage[] = [
  {
    id: 'gallery-1',
    url: '/images/breeds/user-dog-hero.png',
    title: {
      th: 'สุนัขโปรดของคุณ',
      en: 'Your Favorite Dog'
    },
    breed: 'สุนัขโปรด',
    category: 'portrait',
    tags: ['special', 'cute', 'personal'],
    featured: true
  },
  {
    id: 'gallery-2',
    url: 'https://images.unsplash.com/photo-1583337134248-00d3cd6b6c73?w=600&h=400&fit=crop',
    title: {
      th: 'สุนัขที่กำลังเล่นอยู่ในสนามหญ้า',
      en: 'Dog playing in the grass field'
    },
    breed: 'Golden Retriever',
    category: 'action',
    tags: ['playing', 'outdoor', 'happy'],
    featured: true
  },
  {
    id: 'gallery-3',
    url: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=600&h=400&fit=crop',
    title: {
      th: 'สุนัขที่กำลังนอนอยู่อย่างสบาย',
      en: 'Dog sleeping comfortably'
    },
    breed: 'Labrador',
    category: 'portrait',
    tags: ['sleeping', 'relaxed', 'cute'],
    featured: true
  },
  {
    id: 'gallery-4',
    url: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=400&fit=crop',
    title: {
      th: 'สุนัขที่กำลังมองหน้ากล้อง',
      en: 'Dog looking at the camera'
    },
    breed: 'German Shepherd',
    category: 'portrait',
    tags: ['portrait', 'intense', 'focused'],
    featured: false
  }
];

export const getMockGalleryImages = () => mockGalleryImages;
export const getFeaturedGalleryImages = () => mockGalleryImages.filter(img => img.featured);
export const getMockGalleryImagesByCategory = (category: string) => mockGalleryImages.filter(img => img.category === category);