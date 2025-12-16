export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Şirket Adı</h3>
            <p className="text-gray-400">
              İnovatif çözümler ve profesyonel hizmetler sunuyoruz.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Hızlı Linkler</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#anasayfa" className="hover:text-white transition">Ana Sayfa</a></li>
              <li><a href="#hizmetler" className="hover:text-white transition">Hizmetler</a></li>
              <li><a href="#hakkimizda" className="hover:text-white transition">Hakkımızda</a></li>
              <li><a href="#iletisim" className="hover:text-white transition">İletişim</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Hizmetler</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition">Web Tasarım</a></li>
              <li><a href="#" className="hover:text-white transition">Yazılım Geliştirme</a></li>
              <li><a href="#" className="hover:text-white transition">Danışmanlık</a></li>
              <li><a href="#" className="hover:text-white transition">Dijital Pazarlama</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">İletişim</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Email: info@sirketadi.com</li>
              <li>Telefon: +90 (XXX) XXX XX XX</li>
              <li>Adres: İstanbul, Türkiye</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Şirket Adı. Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  );
}

