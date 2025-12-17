import Link from 'next/link';

export default function Home() {
  const featuredProjects = [
    {
      id: 1,
      title: "Modern Villa Tasarımı",
      description: "Çağdaş mimari yaklaşımla tasarlanmış lüks villa",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
    },
    {
      id: 2,
      title: "Kentsel Dönüşüm Projesi",
      description: "Sürdürülebilir kent yaşamı için örnek proje",
      image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&h=600&fit=crop",
    },
    {
      id: 3,
      title: "Ticari Kompleks",
      description: "Modern iş merkezi ve ofis kompleksi",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black opacity-50"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-20"></div>
        <div className="relative z-10 text-center px-6">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 text-white">
            MİMARLIK
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Yaratıcı tasarımlar ve modern mimari çözümler
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/tasarimlar"
              className="px-8 py-3 bg-white text-black font-semibold hover:bg-gray-200 transition rounded-lg"
            >
              Tasarımlarımızı Keşfet
            </Link>
            <Link
              href="/iletisim"
              className="px-8 py-3 border-2 border-white text-white font-semibold hover:bg-white hover:text-black transition rounded-lg"
            >
              İletişime Geç
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 px-6 bg-black">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Öne Çıkan Tasarımlar</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Yaratıcılık ve işlevselliği bir araya getiren projelerimiz
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <Link
                key={project.id}
                href="/tasarimlar"
                className="group relative overflow-hidden rounded-lg bg-gray-900 hover:scale-105 transition-transform duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-white">{project.title}</h3>
                  <p className="text-gray-400">{project.description}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/tasarimlar"
              className="inline-block px-8 py-3 border-2 border-white text-white font-semibold hover:bg-white hover:text-black transition rounded-lg"
            >
              Tüm Tasarımları Gör
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 px-6 bg-gray-900">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Hakkımızda</h2>
              <p className="text-gray-300 text-lg mb-4">
                Mimarlık alanında uzman ekibimizle, modern ve sürdürülebilir tasarım çözümleri sunuyoruz.
              </p>
              <p className="text-gray-400 mb-6">
                Yaratıcılık, işlevsellik ve estetiği bir araya getirerek, müşterilerimize en iyi hizmeti sunmak için çalışıyoruz.
              </p>
              <Link
                href="/hakkimizda"
                className="inline-block px-8 py-3 bg-white text-black font-semibold hover:bg-gray-200 transition rounded-lg"
              >
                Daha Fazla Bilgi
              </Link>
            </div>
            <div className="aspect-square rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=800&fit=crop"
                alt="Hakkımızda"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
