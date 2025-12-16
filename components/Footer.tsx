import React from 'react';
import { Facebook, Twitter, Instagram, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-ink text-white mt-16 py-12 border-t-8 border-accent">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <div className="text-center md:text-left">
          <h3 className="font-serif text-2xl font-bold mb-4">BAJO LA LUPA</h3>
          <p className="font-body text-gray-400 text-sm leading-relaxed">
            Periodismo comprometido con la verdad. Cobertura global de los eventos que definen nuestro tiempo, 
            desde la política internacional hasta los avances tecnológicos.
          </p>
        </div>

        <div className="text-center">
          <h4 className="font-sans font-bold uppercase tracking-widest mb-4 text-sm">Secciones</h4>
          <ul className="space-y-2 font-serif text-gray-400 text-sm">
            <li className="hover:text-white cursor-pointer">Política Internacional</li>
            <li className="hover:text-white cursor-pointer">Mercados Financieros</li>
            <li className="hover:text-white cursor-pointer">Ciencia y Salud</li>
            <li className="hover:text-white cursor-pointer">Opinión</li>
          </ul>
        </div>

        <div className="text-center md:text-right">
          <h4 className="font-sans font-bold uppercase tracking-widest mb-4 text-sm">Síguenos</h4>
          <div className="flex justify-center md:justify-end gap-4 mb-6">
            <Facebook className="hover:text-accent cursor-pointer" />
            <Twitter className="hover:text-accent cursor-pointer" />
            <Instagram className="hover:text-accent cursor-pointer" />
          </div>
          <div className="flex items-center justify-center md:justify-end gap-2 text-gray-400 text-sm">
             <Mail size={16} />
             <span>redaccion@bajolalupa.com</span>
          </div>
        </div>

      </div>
      
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-gray-800 text-center text-xs text-gray-500 font-sans">
        &copy; {new Date().getFullYear()} Bajo la Lupa Noticias. Todos los derechos reservados.
      </div>
    </footer>
  );
};