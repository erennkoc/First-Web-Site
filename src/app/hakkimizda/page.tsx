export default function HakkimizdaPage() {
  return (
    <div className="min-h-screen bg-black py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Hakkımızda</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Mimarlık tutkumuz ve deneyimimiz hakkında
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-3xl font-bold mb-6">Vizyonumuz</h2>
            <p className="text-gray-300 text-lg mb-4">
              Modern mimarlık alanında öncü olmak ve yaratıcı tasarım çözümleri sunmak misyonumuzdur.
            </p>
            <p className="text-gray-400 mb-4">
              Her projede estetik, işlevsellik ve sürdürülebilirliği bir araya getirerek, müşterilerimize en iyi deneyimi sunmayı hedefliyoruz.
            </p>
            <p className="text-gray-400">
              Yılların deneyimi ve yenilikçi yaklaşımımızla, mimarlık dünyasında fark yaratan projeler üretiyoruz.
            </p>
          </div>
          <div className="aspect-square rounded-lg overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=800&fit=crop"
              alt="Vizyonumuz"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-gray-900 rounded-lg p-8 border border-gray-800">
            <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mb-6">
              <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-4">Yenilikçilik</h3>
            <p className="text-gray-400">
              Her projede en yeni teknolojileri ve tasarım trendlerini kullanıyoruz.
            </p>
          </div>
          <div className="bg-gray-900 rounded-lg p-8 border border-gray-800">
            <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mb-6">
              <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-4">Kalite</h3>
            <p className="text-gray-400">
              En yüksek standartlarda işçilik ve malzeme kalitesi sunuyoruz.
            </p>
          </div>
          <div className="bg-gray-900 rounded-lg p-8 border border-gray-800">
            <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mb-6">
              <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-4">Sürdürülebilirlik</h3>
            <p className="text-gray-400">
              Çevre dostu ve sürdürülebilir tasarım çözümleri üretiyoruz.
            </p>
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-gray-900 rounded-lg p-8 border border-gray-800">
          <h2 className="text-3xl font-bold mb-6 text-center">Ekibimiz</h2>
          <p className="text-gray-400 text-center max-w-3xl mx-auto">
            Uzman mimarlar, tasarımcılar ve mühendislerden oluşan ekibimizle, 
            en karmaşık projeleri bile başarıyla hayata geçiriyoruz. 
            Her ekip üyesi kendi alanında uzman ve deneyimlidir.
          </p>
        </div>
      </div>
    </div>
  );
}
