'use client';

export default function Contact() {
  return (
    <section id="iletisim" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">İletişime Geçin</h2>
            <p className="text-xl text-gray-600">
              Sorularınız için bize ulaşın
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">İletişim Bilgileri</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="text-blue-600 mr-4">📍</div>
                  <div>
                    <div className="font-semibold">Adres</div>
                    <div className="text-gray-600">İstanbul, Türkiye</div>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="text-blue-600 mr-4">📧</div>
                  <div>
                    <div className="font-semibold">Email</div>
                    <div className="text-gray-600">info@sirketadi.com</div>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="text-blue-600 mr-4">📞</div>
                  <div>
                    <div className="font-semibold">Telefon</div>
                    <div className="text-gray-600">+90 (XXX) XXX XX XX</div>
                  </div>
                </div>
              </div>
            </div>
            
            <form className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="Adınız"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div>
                <textarea
                  placeholder="Mesajınız"
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Gönder
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

