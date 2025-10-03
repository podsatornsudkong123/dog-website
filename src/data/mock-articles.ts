import { CareArticle } from '@/types';

export const mockCareArticles: CareArticle[] = [
  {
    id: 'article-1',
    title: {
      th: 'การดูแลสุนัขเบื้องต้น (ตัวอย่าง)',
      en: 'Basic Dog Care Guide (Sample)'
    },
    content: {
      th: 'นี่คือบทความตัวอย่างเกี่ยวกับการดูแลสุนัข เนื้อหานี้เป็นข้อมูลจำลองสำหรับการสาธิตเว็บไซต์เท่านั้น ไม่ใช่ข้อมูลจริงที่สามารถนำไปใช้ได้ การดูแลสุนัขที่ดีต้องให้ความสำคัญกับอาหาร การออกกำลังกาย และการสุขอนามัย',
      en: 'This is a sample article about dog care. This content is mockup data for website demonstration only and not real information that can be used. Good dog care requires attention to food, exercise, and hygiene.'
    },
    category: 'general',
    author: 'Sample Author',
    publishDate: '2025-10-03',
    readTime: 5,
    tags: ['basic-care', 'beginner', 'sample'],
    featuredImage: '/images/breeds/user-dog-hero.png'
  },
  {
    id: 'article-2',
    title: {
      th: 'การฝึกสุนัขพื้นฐาน (ตัวอย่าง)',
      en: 'Basic Dog Training (Sample)'
    },
    content: {
      th: 'นี่คือบทความตัวอย่างเกี่ยวกับการฝึกสุนัข เนื้อหานี้เป็นข้อมูลจำลองสำหรับการสาธิตเว็บไซต์เท่านั้น การฝึกสุนัขต้องใช้ความอดทนและความสม่ำเสมอ',
      en: 'This is a sample article about dog training. This content is mockup data for website demonstration only. Dog training requires patience and consistency.'
    },
    category: 'training',
    author: 'Another Sample Author',
    publishDate: '2025-10-02',
    readTime: 7,
    tags: ['training', 'basic', 'sample'],
    featuredImage: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&h=400&fit=crop'
  },
  {
    id: 'article-3',
    title: {
      th: 'โภชนาการที่เหมาะสมสำหรับสุนัข (ตัวอย่าง)',
      en: 'Proper Nutrition for Dogs (Sample)'
    },
    content: {
      th: 'นี่คือบทความตัวอย่างเกี่ยวกับโภชนาการสุนัข เนื้อหานี้เป็นข้อมูลจำลองสำหรับการสาธิตเว็บไซต์เท่านั้น การเลือกอาหารที่เหมาะสมสำคัญต่อสุขภาพของสุนัข',
      en: 'This is a sample article about dog nutrition. This content is mockup data for website demonstration only. Choosing the right food is important for dog health.'
    },
    category: 'nutrition',
    author: 'Nutrition Expert Sample',
    publishDate: '2025-10-01',
    readTime: 6,
    tags: ['nutrition', 'health', 'sample'],
    featuredImage: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=800&h=400&fit=crop'
  }
];

export const getMockCareArticles = () => mockCareArticles;
export const getMockCareArticleById = (id: string) => mockCareArticles.find(article => article.id === id);