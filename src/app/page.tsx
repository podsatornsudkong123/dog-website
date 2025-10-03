'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getMockBreeds, getMockCareArticles, getFeaturedGalleryImages } from '@/data';
import { DogBreed, CareArticle, GalleryImage } from '@/types';

export default function Home() {
  const [currentLang, setCurrentLang] = useState<'th' | 'en'>('th');
  const [breeds, setBreeds] = useState<DogBreed[]>([]);
  const [articles, setArticles] = useState<CareArticle[]>([]);
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([]);

  useEffect(() => {
    setBreeds(getMockBreeds());
    setArticles(getMockCareArticles());
    setGalleryImages(getFeaturedGalleryImages());
  }, []);

  const texts = {
    th: {
      heroTitle: 'โลกของสุนัข',
      heroSubtitle: 'สำหรับคนรักสุนัขชาวไทย',
      heroDescription: 'เว็บไซต์ข้อมูลสุนัขครบวงจร บทความ และรูปภาพสุนัขน่ารักๆ',
      featuredBreeds: 'สายพันธุ์แนะนำ',
      learnMore: 'เรียนรู้เพิ่มเติม',
      recentArticles: 'บทความล่าสุด',
      readTime: 'อ่าน',
      minutes: 'นาที',
      viewGallery: 'ดูแกลเลอรี่',
      exploreBreeds: 'สำรวจสายพันธุ์',
      readArticles: 'อ่านบทความ',
      viewAllBreeds: 'ดูสายพันธุ์ทั้งหมด',
      viewAllArticles: 'ดูบทความทั้งหมด',
      viewAllGallery: 'ดูแกลเลอรี่ทั้งหมด'
    },
    en: {
      heroTitle: 'DogWorld',
      heroSubtitle: 'For Thai Dog Lovers',
      heroDescription: 'Complete dog information website with articles and cute dog photos',
      featuredBreeds: 'Featured Breeds',
      learnMore: 'Learn More',
      recentArticles: 'Recent Articles',
      readTime: 'Read',
      minutes: 'minutes',
      viewGallery: 'View Gallery',
      exploreBreeds: 'Explore Breeds',
      readArticles: 'Read Articles',
      viewAllBreeds: 'View All Breeds',
      viewAllArticles: 'View All Articles',
      viewAllGallery: 'View All Gallery'
    }
  };

  const t = texts[currentLang];

  const featuredBreeds = breeds.slice(0, 3);
  const recentArticles = articles.slice(0, 3);
  const featuredGallery = galleryImages.slice(0, 6);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-amber-400 to-orange-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                {t.heroTitle}
              </h1>
              <p className="text-2xl mb-4 text-amber-100">
                {t.heroSubtitle}
              </p>
              <p className="text-lg mb-8 text-amber-50 max-w-lg">
                {t.heroDescription}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/breeds"
                  className="bg-white text-amber-600 px-8 py-3 rounded-lg font-semibold hover:bg-amber-50 transition-colors"
                >
                  {t.exploreBreeds}
                </Link>
                <Link
                  href="/gallery"
                  className="bg-amber-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-amber-700 transition-colors"
                >
                  {t.viewGallery}
                </Link>
              </div>
            </div>
            <div className="relative">
              {breeds.length > 0 && (
                <div className="relative">
                  <Image
                    src={breeds[0].images.main}
                    alt={breeds[0].name[currentLang]}
                    width={500}
                    height={400}
                    className="rounded-2xl shadow-2xl object-cover"
                    priority
                  />
                  <div className="absolute -bottom-6 -right-6 bg-white text-gray-900 p-4 rounded-xl shadow-lg">
                    <p className="font-semibold">{breeds[0].name[currentLang]}</p>
                    <p className="text-sm text-gray-600">{breeds[0].origin}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Breeds Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {t.featuredBreeds}
            </h2>
            <div className="w-24 h-1 bg-amber-500 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {featuredBreeds.map((breed) => (
              <div key={breed.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative h-48">
                  <Image
                    src={breed.images.main}
                    alt={breed.name[currentLang]}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {breed.name[currentLang]}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {breed.description[currentLang]}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {breed.characteristics.temperament.slice(0, 3).map((trait, index) => (
                      <span
                        key={index}
                        className="bg-amber-100 text-amber-800 px-2 py-1 rounded-full text-xs"
                      >
                        {trait}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/breeds/${breed.id}`}
                    className="text-amber-600 hover:text-amber-700 font-medium flex items-center"
                  >
                    {t.learnMore}
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/breeds"
              className="inline-flex items-center bg-amber-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-amber-700 transition-colors"
            >
              {t.viewAllBreeds}
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Recent Articles Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {t.recentArticles}
            </h2>
            <div className="w-24 h-1 bg-amber-500 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {recentArticles.map((article) => (
              <article key={article.id} className="group">
                <div className="relative h-48 mb-4 overflow-hidden rounded-lg">
                  <Image
                    src={article.featuredImage || '/images/placeholder/article-placeholder.jpg'}
                    alt={article.title[currentLang]}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="mb-2">
                  <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm">
                    {article.category}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-amber-600 transition-colors">
                  {article.title[currentLang]}
                </h3>
                <p className="text-gray-600 mb-4 text-sm">
                  {t.readTime} {article.readTime} {t.minutes}
                </p>
                <Link
                  href={`/care/${article.id}`}
                  className="text-amber-600 hover:text-amber-700 font-medium flex items-center"
                >
                  {t.readArticles}
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </article>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/care"
              className="inline-flex items-center bg-amber-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-amber-700 transition-colors"
            >
              {t.viewAllArticles}
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Gallery Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {t.viewGallery}
            </h2>
            <div className="w-24 h-1 bg-amber-500 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            {featuredGallery.map((image) => (
              <div key={image.id} className="relative group overflow-hidden rounded-lg">
                <div className="relative h-64">
                  <Image
                    src={image.url}
                    alt={image.title[currentLang]}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-opacity duration-300 flex items-center justify-center">
                    <p className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center px-4">
                      {image.title[currentLang]}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center bg-amber-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-amber-700 transition-colors"
            >
              {t.viewAllGallery}
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}