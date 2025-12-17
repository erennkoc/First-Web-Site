import Link from 'next/link';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-900">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-white hover:text-gray-300 transition">
            MİMARLIK
          </Link>
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-300 hover:text-white transition">
              Ana Sayfa
            </Link>
            <Link href="/tasarimlar" className="text-gray-300 hover:text-white transition">
              Tasarımlarımız
            </Link>
            <Link href="/hakkimizda" className="text-gray-300 hover:text-white transition">
              Hakkımızda
            </Link>
            <Link href="/iletisim" className="text-gray-300 hover:text-white transition">
              İletişim
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}

