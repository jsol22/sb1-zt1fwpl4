import { Instagram, Ticket } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-black via-gray-900 to-black">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(220,38,38,0.1),transparent_50%)]"></div>

      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-800 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 text-center px-4">
        <div className="logo-container mb-12 animate-fadeInScale">
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-red-600 blur-2xl opacity-50 animate-pulse"></div>
            <img
              src="/src/assets/imagen_de_whatsapp_2025-12-15_a_las_09.12.27_f89e8dea.jpg"
              alt="LEM Nights"
              className="relative w-64 h-64 md:w-80 md:h-80 object-cover rounded-full border-4 border-red-600 shadow-2xl shadow-red-600/50"
            />
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fadeInUp tracking-wider">
          LEM NIGHTS
        </h1>

        <p className="text-xl md:text-2xl text-gray-300 mb-12 animate-fadeInUp animation-delay-200">
          La noche es nuestra
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fadeInUp animation-delay-400">
          <a
            href="https://web.fourvenues.com/es/lem-lem?utm_medium=social&utm_source=heylink.me"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative px-8 py-4 bg-red-600 text-white rounded-full font-semibold text-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-red-600/50 flex items-center gap-3"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-red-700 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            <Ticket className="relative z-10 w-6 h-6" />
            <span className="relative z-10">Comprar Entradas</span>
          </a>

          <a
            href="https://www.instagram.com/lem.nights?igsh=eHh0cGN6bTBmajI3"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-full font-semibold text-lg border-2 border-white/20 overflow-hidden transition-all duration-300 hover:scale-105 hover:bg-white/20 hover:border-white/40 flex items-center gap-3"
          >
            <Instagram className="w-6 h-6" />
            <span>Síguenos</span>
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-white/50 rounded-full animate-scroll"></div>
        </div>
      </div>
    </section>
  );
}
