/**
 * ============================================
 * SECCIÓN: HERO / PRINCIPAL
 * ============================================
 * 
 * EDITAR AQUÍ:
 * - Título principal: Líneas 35-39
 * - Descripción: Línea 42
 * - Botón WhatsApp: Línea 48 (número en href)
 * - Precios flotantes: Líneas 80, 88
 * 
 * ============================================
 */

import { motion } from 'framer-motion';
import { ChevronRight, ShieldCheck, Zap, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] md:min-h-screen flex items-center pt-16 md:pt-20 overflow-hidden" data-testid="hero-section">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-blue/5 -skew-x-12 transform origin-top-right -z-10" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl -z-10" />
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-4 md:gap-8 text-center lg:text-left"
          >
            {/* EDITAR: Etiqueta superior */}
            <div className="flex items-center gap-2 bg-brand-red/10 text-brand-red px-3 py-1.5 md:px-4 md:py-2 rounded-full w-fit mx-auto lg:mx-0">
              <Star className="w-3.5 h-3.5 md:w-4 md:h-4 fill-current" />
              <span className="text-xs md:text-sm font-bold tracking-wide uppercase">Líderes en Reparación</span>
            </div>
            
            {/* EDITAR: Título principal */}
            <h1 className="text-4xl md:text-7xl font-bold leading-[1.1] text-brand-blue" data-testid="hero-title">
              Tu Celular, <br />
              <span className="text-brand-red">Como Nuevo</span> <br />
              en Minutos.
            </h1>
            
            {/* EDITAR: Descripción */}
            <p className="text-base md:text-xl text-gray-600 max-w-lg leading-relaxed mx-auto lg:mx-0" data-testid="hero-description">
              En <span className="font-bold text-brand-blue">Display</span>, resucitamos tu smartphone con piezas premium y técnicos certificados.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center lg:justify-start">
              {/* EDITAR: Botón WhatsApp con animación especial */}
              <a
                href="https://wa.me/5214931420507"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp-animated"
                data-testid="hero-whatsapp-btn"
              >
                <span className="text-container">
                  <span className="text flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    Cotizar por WhatsApp
                  </span>
                </span>
              </a>
              <a
                href="#servicios"
                className="bg-brand-light text-brand-blue px-6 py-3 md:px-8 md:py-4 rounded-2xl font-bold text-base md:text-lg border-2 border-brand-blue/20 hover:border-brand-blue/40 transition-all flex items-center justify-center gap-2"
                data-testid="hero-services-btn"
              >
                Ver Servicios
                <ChevronRight className="w-5 h-5" />
              </a>
            </div>
            
            <div className="flex items-center justify-center lg:justify-start gap-4 md:gap-8 pt-2 md:pt-4">
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-brand-red/10 flex items-center justify-center">
                  <ShieldCheck className="text-brand-red w-5 h-5 md:w-6 md:h-6" />
                </div>
                <div className="text-left">
                  <p className="text-xs md:text-sm font-bold text-brand-blue">Piezas Premium</p>
                  <p className="text-[10px] md:text-xs text-gray-500">Originales</p>
                </div>
              </div>
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-brand-blue/10 flex items-center justify-center">
                  <Zap className="text-brand-blue w-5 h-5 md:w-6 md:h-6" />
                </div>
                <div className="text-left">
                  <p className="text-xs md:text-sm font-bold text-brand-blue">Express</p>
                  <p className="text-[10px] md:text-xs text-gray-500">Mismo día</p>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden md:block"
          >
            <div className="relative z-10 w-full aspect-square max-w-xl mx-auto">
              <img
                src="https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?auto=format&fit=crop&q=80&w=800"
                alt="Reparación de Celular"
                className="w-full h-full object-cover rounded-[3rem] shadow-2xl rotate-3"
                data-testid="hero-image"
              />
              {/* EDITAR: Tarjeta flotante de pantallas */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-8 -right-8 bg-white/90 backdrop-blur-lg p-6 rounded-2xl shadow-xl z-20 hidden md:block border-2 border-brand-red/20"
              >
                <p className="text-sm font-bold text-brand-blue">Pantallas</p>
                <p className="text-xs text-brand-red font-semibold">Desde $700 MXN</p>
              </motion.div>
              {/* EDITAR: Tarjeta flotante de baterías */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-8 -left-8 bg-white/90 backdrop-blur-lg p-6 rounded-2xl shadow-xl z-20 hidden md:block border-2 border-brand-blue/20"
              >
                <p className="text-sm font-bold text-brand-blue">Baterías</p>
                <p className="text-xs text-brand-red font-semibold">$750 MXN</p>
              </motion.div>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-brand-blue/10 to-brand-red/10 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
