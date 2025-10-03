'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Language } from '@/types';

interface HeaderProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
}

export default function Header({ currentLang, onLanguageChange }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const texts = {
    th: {
      home: 'หน้าแรก',
      breeds: 'สายพันธุ์',
      care: 'การดูแล',
      gallery: 'แกลเลอรี่',
      language: 'ภาษา'
    },
    en: {
      home: 'Home',
      breeds: 'Breeds',
      care: 'Care',
      gallery: 'Gallery',
      language: 'Language'
    }
  };

  const t = texts[currentLang];

  return (
    <header className="bg-white shadow-md">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center mr-3">
                <span className="text-white font-bold text-xl">🐕</span>
              </div>
              <span className="font-bold text-xl text-gray-900">DogWorld</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-gray-700 hover:text-amber-500 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              {t.home}
            </Link>
            <Link
              href="/breeds"
              className="text-gray-700 hover:text-amber-500 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              {t.breeds}
            </Link>
            <Link
              href="/care"
              className="text-gray-700 hover:text-amber-500 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              {t.care}
            </Link>
            <Link
              href="/gallery"
              className="text-gray-700 hover:text-amber-500 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              {t.gallery}
            </Link>
          </div>

          {/* Language Switcher */}
          <div className="hidden md:flex items-center">
            <div className="relative">
              <select
                value={currentLang}
                onChange={(e) => onLanguageChange(e.target.value as Language)}
                className="appearance-none bg-gray-100 border border-gray-300 rounded-md px-3 py-1 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                <option value="th">ไทย</option>
                <option value="en">English</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-amber-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-amber-500"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link
                href="/"
                className="text-gray-700 hover:text-amber-500 block px-3 py-2 rounded-md text-base font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {t.home}
              </Link>
              <Link
                href="/breeds"
                className="text-gray-700 hover:text-amber-500 block px-3 py-2 rounded-md text-base font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {t.breeds}
              </Link>
              <Link
                href="/care"
                className="text-gray-700 hover:text-amber-500 block px-3 py-2 rounded-md text-base font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {t.care}
              </Link>
              <Link
                href="/gallery"
                className="text-gray-700 hover:text-amber-500 block px-3 py-2 rounded-md text-base font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {t.gallery}
              </Link>
              <div className="px-3 py-2">
                <select
                  value={currentLang}
                  onChange={(e) => onLanguageChange(e.target.value as Language)}
                  className="bg-gray-100 border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  <option value="th">ไทย</option>
                  <option value="en">English</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}