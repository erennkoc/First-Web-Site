export default function About() {
  return (
    <section id="hakkimizda" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Hakkımızda</h2>
            <p className="text-xl text-gray-600">
              Misyonumuz ve vizyonumuz
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Misyonumuz</h3>
              <p className="text-gray-600 mb-6">
                Müşterilerimize en kaliteli hizmeti sunarak, onların başarısına katkıda bulunmak.
                İnovatif çözümlerle sektörde öncü olmak.
              </p>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Vizyonumuz</h3>
              <p className="text-gray-600">
                Türkiye'nin önde gelen teknoloji şirketlerinden biri olmak ve 
                global pazarda rekabet edebilen çözümler üretmek.
              </p>
            </div>
            
            <div className="bg-blue-600 text-white p-8 rounded-xl">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="text-4xl font-bold mb-2">10+</div>
                  <div className="text-blue-100">Yıllık Deneyim</div>
                </div>
                <div>
                  <div className="text-4xl font-bold mb-2">500+</div>
                  <div className="text-blue-100">Mutlu Müşteri</div>
                </div>
                <div>
                  <div className="text-4xl font-bold mb-2">50+</div>
                  <div className="text-blue-100">Tamamlanan Proje</div>
                </div>
                <div>
                  <div className="text-4xl font-bold mb-2">24/7</div>
                  <div className="text-blue-100">Destek</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

