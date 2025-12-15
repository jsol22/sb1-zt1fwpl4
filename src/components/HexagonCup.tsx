import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

export default function HexagonCup() {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText('HEXAGONRA');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative py-24 px-4 bg-black overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(220,38,38,0.05)_25%,rgba(220,38,38,0.05)_50%,transparent_50%,transparent_75%,rgba(220,38,38,0.05)_75%)] bg-[length:60px_60px] animate-slideBackground"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="hexagon-card bg-gradient-to-br from-gray-900 to-black border-2 border-red-600/50 rounded-3xl p-8 md:p-12 shadow-2xl shadow-red-600/20 transform hover:scale-105 transition-all duration-500">
          <div className="text-center">
            <div className="inline-block mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-red-600 blur-xl opacity-50"></div>
                <h2 className="relative text-4xl md:text-5xl font-bold text-white mb-2">
                  HEXAGON CUP
                </h2>
              </div>
            </div>

            <p className="text-xl text-gray-300 mb-8">
              Vive la experiencia definitiva
            </p>

            <div className="bg-black/50 backdrop-blur-sm border border-red-600/30 rounded-2xl p-6 mb-8">
              <p className="text-sm text-gray-400 mb-3 uppercase tracking-wider">
                Código de Descuento
              </p>
              <div className="flex items-center justify-center gap-4">
                <span className="text-3xl md:text-4xl font-bold text-red-500 tracking-widest font-mono">
                  HEXAGONRA
                </span>
                <button
                  onClick={copyCode}
                  className="p-3 bg-red-600 hover:bg-red-700 rounded-lg transition-colors duration-200"
                  aria-label="Copiar código"
                >
                  {copied ? (
                    <Check className="w-5 h-5 text-white" />
                  ) : (
                    <Copy className="w-5 h-5 text-white" />
                  )}
                </button>
              </div>
              {copied && (
                <p className="text-green-400 text-sm mt-3 animate-fadeIn">
                  Código copiado
                </p>
              )}
            </div>

            <a
              href="https://feverup.com/m/478806"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-10 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-full font-semibold text-lg hover:from-red-700 hover:to-red-800 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-red-600/50"
            >
              Conseguir Entradas
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
