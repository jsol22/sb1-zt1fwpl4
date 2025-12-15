import { Instagram, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-black border-t border-red-600/20 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-white mb-2">LEM NIGHTS</h3>
            <p className="text-gray-400">La mejor experiencia nocturna</p>
          </div>

          <div className="flex gap-6">
            <a
              href="https://www.instagram.com/lem.nights?igsh=eHh0cGN6bTBmajI3"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-white/5 hover:bg-red-600 rounded-full transition-all duration-300 hover:scale-110 border border-white/10 hover:border-red-600"
            >
              <Instagram className="w-6 h-6 text-white" />
            </a>
            <a
              href="mailto:contact@lemnights.com"
              className="p-4 bg-white/5 hover:bg-red-600 rounded-full transition-all duration-300 hover:scale-110 border border-white/10 hover:border-red-600"
            >
              <Mail className="w-6 h-6 text-white" />
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center">
          <p className="text-gray-500 text-sm">
            {new Date().getFullYear()} LEM Nights. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
