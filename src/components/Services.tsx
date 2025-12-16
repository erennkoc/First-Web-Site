export default function Services() {
  const services = [
    {
      title: "Web Tasarım",
      description: "Modern ve responsive web siteleri tasarlıyoruz",
      icon: "🌐",
    },
    {
      title: "Yazılım Geliştirme",
      description: "Özel yazılım çözümleri geliştiriyoruz",
      icon: "💻",
    },
    {
      title: "Dijital Pazarlama",
      description: "Markanızı dijital dünyada öne çıkarıyoruz",
      icon: "📱",
    },
    {
      title: "Danışmanlık",
      description: "İş stratejiniz için profesyonel danışmanlık",
      icon: "📊",
    },
  ];

  return (
    <section id="hizmetler" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Hizmetlerimiz</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Geniş hizmet yelpazemizle ihtiyaçlarınıza uygun çözümler sunuyoruz
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 hover:shadow-xl transition cursor-pointer border border-blue-100"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

