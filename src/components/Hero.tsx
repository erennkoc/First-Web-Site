export default function Hero() {
  return (
    <section id="anasayfa" className="pt-32 pb-20 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            İnovatif Çözümlerle
            <span className="text-blue-600"> Geleceği Şekillendirin</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Profesyonel hizmetlerimizle işletmenizi bir sonraki seviyeye taşıyoruz.
            Modern teknolojiler ve uzman ekibimizle yanınızdayız.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition shadow-lg">
              Hizmetlerimizi Keşfedin
            </button>
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition shadow-lg border-2 border-blue-600">
              İletişime Geçin
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

