import { useState } from 'react';
import { X } from 'lucide-react';

const images = [
  {
    src: '/src/assets/imagen_de_whatsapp_2025-12-15_a_las_09.17.28_446a0ff8.jpg',
    alt: 'Evento LEM Nights 1',
  },
  {
    src: '/src/assets/imagen_de_whatsapp_2025-12-15_a_las_09.17.28_6ee2b32e.jpg',
    alt: 'Evento LEM Nights 2',
  },
  {
    src: '/src/assets/imagen_de_whatsapp_2025-12-15_a_las_09.17.28_eb94910e.jpg',
    alt: 'Evento LEM Nights 3',
  },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section className="relative py-24 px-4 bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 animate-fadeInUp">
            Nuestros Eventos
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-red-600 to-red-800 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl cursor-pointer transform hover:scale-105 transition-all duration-500 animate-fadeInUp"
              style={{ animationDelay: `${index * 150}ms` }}
              onClick={() => setSelectedImage(image.src)}
            >
              <div className="aspect-square relative">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute inset-0 border-2 border-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 m-4 rounded-xl"></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 p-3 bg-red-600 hover:bg-red-700 rounded-full transition-colors duration-200"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-6 h-6 text-white" />
          </button>
          <img
            src={selectedImage}
            alt="Evento ampliado"
            className="max-w-full max-h-full object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
