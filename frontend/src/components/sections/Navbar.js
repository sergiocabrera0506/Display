/**
 * ============================================
 * SECCIÓN: NAVBAR / NAVEGACIÓN
 * ============================================
 * 
 * EDITAR AQUÍ:
 * - Links de navegación: Líneas 27-32
 * - Número de teléfono: Línea 66
 * - Botón WhatsApp: Línea 73
 * 
 * ============================================
 */

import { useState, useEffect } from 'react';
import { Menu, X, Phone, Smartphone } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* EDITAR: Links de navegación */
  const navLinks = [
    { href: '#servicios', label: 'Servicios' },
    { href: '#accesorios', label: 'Accesorios' },
    { href: '#galeria', label: 'Galería' },
    { href: '#resenas', label: 'Reseñas' },
  ];

  return (
    <nav 
      data-testid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-20">
          <a href="/" className="flex items-center gap-2" data-testid="logo">
            <div className="w-10 h-10 bg-brand-blue rounded-xl flex items-center justify-center">
              <Smartphone className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-brand-blue">Display</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-600 hover:text-brand-red transition-colors"
                data-testid={`nav-link-${link.label.toLowerCase()}`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            {/* EDITAR: Número de teléfono */}
            <a
              href="tel:+5214931420507"
              className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-brand-blue"
              data-testid="phone-link"
            >
              <Phone className="w-4 h-4 text-brand-red" />
              +52 1 493 142 0507
            </a>
            {/* EDITAR: Botón WhatsApp */}
            <a
              href="https://wa.me/5214931420507"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-red text-white px-6 py-2.5 rounded-full font-medium hover:bg-brand-red/90 transition-all"
              data-testid="whatsapp-cta"
            >
              WhatsApp
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-brand-blue"
            data-testid="mobile-menu-btn"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 border-t border-gray-200" data-testid="mobile-menu">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block py-3 text-sm font-medium text-gray-600 hover:text-brand-red"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/5214931420507"
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-4 bg-primary text-primary-foreground px-6 py-3 rounded-full font-medium text-center"
            >
              Contactar por WhatsApp
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
