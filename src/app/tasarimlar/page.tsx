'use client';

import { useState } from 'react';

export default function TasarimlarPage() {
  const [designs, setDesigns] = useState([
    {
      id: 1,
      title: "Modern Villa Tasarımı",
      description: "Çağdaş mimari yaklaşımla tasarlanmış lüks villa",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
      category: "Konut",
    },
    {
      id: 2,
      title: "Kentsel Dönüşüm Projesi",
      description: "Sürdürülebilir kent yaşamı için örnek proje",
      image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&h=600&fit=crop",
      category: "Kentsel",
    },
    {
      id: 3,
      title: "Ticari Kompleks",
      description: "Modern iş merkezi ve ofis kompleksi",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
      category: "Ticari",
    },
    {
      id: 4,
      title: "Yenilikçi Ofis Binası",
      description: "Sürdürülebilir ve modern ofis tasarımı",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
      category: "Ticari",
    },
    {
      id: 5,
      title: "Lüks Konut Projesi",
      description: "Yüksek standartlarda yaşam alanları",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
      category: "Konut",
    },
    {
      id: 6,
      title: "Kültür Merkezi",
      description: "Modern kültür ve sanat merkezi",
      image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop",
      category: "Kamu",
    },
  ]);

  const [selectedCategory, setSelectedCategory] = useState<string>('Tümü');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newDesign, setNewDesign] = useState({
    title: '',
    description: '',
    image: '',
    category: 'Konut',
  });

  const categories = ['Tümü', 'Konut', 'Ticari', 'Kentsel', 'Kamu'];

  const filteredDesigns = selectedCategory === 'Tümü' 
    ? designs 
    : designs.filter(design => design.category === selectedCategory);

  const handleAddDesign = (e: React.FormEvent) => {
    e.preventDefault();
    if (newDesign.title && newDesign.description && newDesign.image) {
      setDesigns([...designs, {
        id: designs.length + 1,
        ...newDesign,
      }]);
      setNewDesign({ title: '', description: '', image: '', category: 'Konut' });
      setIsModalOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-black py-20 px-6">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Tasarımlarımız</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Yaratıcılık ve işlevselliği bir araya getiren mimari projelerimiz
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-lg font-semibold transition ${
                selectedCategory === category
                  ? 'bg-white text-black'
                  : 'bg-gray-900 text-white hover:bg-gray-800'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Add Design Button */}
        <div className="text-center mb-8">
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-8 py-3 bg-white text-black font-semibold hover:bg-gray-200 transition rounded-lg"
          >
            + Yeni Tasarım Ekle
          </button>
        </div>

        {/* Designs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDesigns.map((design) => (
            <div
              key={design.id}
              className="group relative overflow-hidden rounded-lg bg-gray-900 hover:scale-105 transition-transform duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={design.image}
                  alt={design.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="p-6">
                <span className="inline-block px-3 py-1 bg-gray-800 text-gray-300 text-sm rounded-full mb-2">
                  {design.category}
                </span>
                <h3 className="text-xl font-bold mb-2 text-white">{design.title}</h3>
                <p className="text-gray-400">{design.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Design Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-gray-900 rounded-lg p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-800">
            <h2 className="text-3xl font-bold mb-6">Yeni Tasarım Ekle</h2>
            <form onSubmit={handleAddDesign} className="space-y-6">
              <div>
                <label className="block text-gray-300 mb-2">Başlık</label>
                <input
                  type="text"
                  value={newDesign.title}
                  onChange={(e) => setNewDesign({ ...newDesign, title: e.target.value })}
                  className="w-full px-4 py-3 bg-black border border-gray-800 rounded-lg text-white focus:outline-none focus:border-white"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Açıklama</label>
                <textarea
                  value={newDesign.description}
                  onChange={(e) => setNewDesign({ ...newDesign, description: e.target.value })}
                  className="w-full px-4 py-3 bg-black border border-gray-800 rounded-lg text-white focus:outline-none focus:border-white"
                  rows={4}
                  required
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Görsel URL</label>
                <input
                  type="url"
                  value={newDesign.image}
                  onChange={(e) => setNewDesign({ ...newDesign, image: e.target.value })}
                  className="w-full px-4 py-3 bg-black border border-gray-800 rounded-lg text-white focus:outline-none focus:border-white"
                  placeholder="https://..."
                  required
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Kategori</label>
                <select
                  value={newDesign.category}
                  onChange={(e) => setNewDesign({ ...newDesign, category: e.target.value })}
                  className="w-full px-4 py-3 bg-black border border-gray-800 rounded-lg text-white focus:outline-none focus:border-white"
                >
                  <option value="Konut">Konut</option>
                  <option value="Ticari">Ticari</option>
                  <option value="Kentsel">Kentsel</option>
                  <option value="Kamu">Kamu</option>
                </select>
              </div>
              <div className="flex gap-4">
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-white text-black font-semibold hover:bg-gray-200 transition rounded-lg"
                >
                  Ekle
                </button>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-6 py-3 bg-gray-800 text-white font-semibold hover:bg-gray-700 transition rounded-lg"
                >
                  İptal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
