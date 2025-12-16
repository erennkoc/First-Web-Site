'use client';

import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-white/90 backdrop-blur-md shadow-sm z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-blue-600">
            Şirket Adı
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#anasayfa" className="text-gray-700 hover:text-blue-600 transition">Ana Sayfa</a>
            <a href="#hizmetler" className="text-gray-700 hover:text-blue-600 transition">Hizmetler</a>
            <a href="#hakkimizda" className="text-gray-700 hover:text-blue-600 transition">Hakkımızda</a>
            <a href="#iletisim" className="text-gray-700 hover:text-blue-600 transition">İletişim</a>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
              Teklif Al
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 space-y-4 pb-4">
            <a href="#anasayfa" className="block text-gray-700 hover:text-blue-600">Ana Sayfa</a>
            <a href="#hizmetler" className="block text-gray-700 hover:text-blue-600">Hizmetler</a>
            <a href="#hakkimizda" className="block text-gray-700 hover:text-blue-600">Hakkımızda</a>
            <a href="#iletisim" className="block text-gray-700 hover:text-blue-600">İletişim</a>
            <button className="w-full bg-blue-600 text-white px-6 py-2 rounded-lg">
              Teklif Al
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}

