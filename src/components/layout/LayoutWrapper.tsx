'use client';

import { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import { Language } from '@/types';

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const [currentLang, setCurrentLang] = useState<Language>('th');

  return (
    <div className="min-h-screen flex flex-col">
      <Header currentLang={currentLang} onLanguageChange={setCurrentLang} />
      <main className="flex-grow">
        {children}
      </main>
      <Footer currentLang={currentLang} />
    </div>
  );
}