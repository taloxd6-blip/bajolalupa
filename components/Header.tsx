import React, { useState } from 'react';
import { Menu, X, Search } from 'lucide-react';

interface HeaderProps {
  onNavigateHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigateHome }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const currentDate = new Date().toLocaleDateString('es-ES', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <header className="border-b-4 border-black mb-8">
      {/* Top Bar: Date and Secondary utilities */}
      <div className="bg-ink text-white text-xs py-1 px-4 font-sans uppercase tracking-widest flex justify-between items-center">
        <span>{currentDate} | Edición Global</span>
        <div className="flex gap-4">
          <span className="cursor-pointer hover:text-gray-300">Suscribirse</span>
          <span className="cursor-pointer hover:text-gray-300">Ingresar</span>
        </div>
      </div>

      <div className="container mx-auto px-4">
        {/* Main Branding Area */}
        <div className="py-8 flex flex-col md:flex-row items-center justify-between relative">
          
          {/* Mobile Menu Button */}
          <button 
            className="absolute left-0 md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <div className="flex-grow text-center cursor-pointer" onClick={onNavigateHome}>
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-none">
              BAJO LA LUPA
            </h1>
            <p className="font-serif italic text-sm md:text-lg mt-2 text-gray-600">
              Análisis profundo. Periodismo independiente.
            </p>
          </div>

          {/* Search Icon (Desktop) */}
          <div className="hidden md:block absolute right-0">
             <Search size={24} className="text-gray-600 cursor-pointer hover:text-black" />
          </div>
        </div>

        {/* Navigation Bar */}
        <nav className={`md:block ${isMenuOpen ? 'block' : 'hidden'} border-t border-b border-gray-300 py-3 mt-2`}>
          <ul className="flex flex-col md:flex-row justify-center gap-6 md:gap-12 font-sans font-bold text-sm uppercase tracking-widest text-center">
            <li className="hover:text-accent cursor-pointer transition-colors" onClick={onNavigateHome}>Portada</li>
            <li className="hover:text-accent cursor-pointer transition-colors">Política</li>
            <li className="hover:text-accent cursor-pointer transition-colors">Economía</li>
            <li className="hover:text-accent cursor-pointer transition-colors">Sociedad</li>
            <li className="hover:text-accent cursor-pointer transition-colors">Tecnología</li>
            <li className="hover:text-accent cursor-pointer transition-colors">Deportes</li>
          </ul>
        </nav>
      </div>
    </header>
  );
};