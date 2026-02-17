/**
 * ============================================
 * SECCIÓN: SERVICIOS Y PRECIOS
 * ============================================
 * 
 * EDITAR SERVICIOS:
 * - Lista de servicios: Líneas 20-65
 * - Cada servicio tiene: title, description, icon, price, color
 * 
 * AGREGAR NUEVO SERVICIO:
 * Copiar y pegar un bloque como este:
 * {
 *   title: 'Nombre del Servicio',
 *   description: 'Descripción del servicio',
 *   icon: NombreIcono,  // Importar de lucide-react
 *   price: '$XXX MXN',
 *   color: 'bg-color-500',
 * },
 * 
 * COLORES DISPONIBLES: bg-blue-500, bg-green-500, bg-yellow-500, 
 * bg-orange-500, bg-cyan-500, bg-purple-500, bg-red-500, bg-pink-500
 * 
 * ============================================
 */

import { motion } from 'framer-motion';
import { Smartphone, Battery, Zap, Settings, Mic, Wrench, ShieldAlert } from 'lucide-react';

/* ========== LISTA DE SERVICIOS ========== */
/* EDITAR: Modificar precios, descripciones o agregar nuevos servicios aquí */
const services = [
  {
    title: 'Cambio de Pantalla',
    description: 'Reparamos cristales rotos y pantallas LCD/OLED con repuestos originales o de alta calidad.',
    icon: Smartphone,
    price: '$700 - $2,000 MXN',
    color: 'bg-brand-blue',
  },
  {
    title: 'Cambio de Batería',
    description: '¿Tu celular se apaga solo? Recupera la autonomía original de tu dispositivo en 30 minutos.',
    icon: Battery,
    price: '$750 MXN',
    color: 'bg-green-500',
  },
  {
    title: 'Centro de Carga',
    description: 'Si no carga o el cable queda flojo, reemplazamos el pin de carga profesionalmente.',
    icon: Zap,
    price: '$250 MXN',
    color: 'bg-yellow-500',
  },
  {
    title: 'Cambio de Micrófono',
    description: '¿No te escuchan en las llamadas? Reemplazamos el micrófono para que vuelvas a comunicarte.',
    icon: Mic,
    price: '$200 MXN',
    color: 'bg-brand-red',
  },
  {
    title: 'Mantenimiento de Hardware',
    description: 'Limpieza interna, revisión de componentes y optimización física de tu dispositivo.',
    icon: Wrench,
    price: '$200 MXN',
    color: 'bg-cyan-500',
  },
  {
    title: 'Instalación de Software',
    description: 'Instalación de aplicaciones, actualizaciones y configuración de tu dispositivo.',
    icon: Settings,
    price: '$50 MXN',
    color: 'bg-purple-500',
  },
  {
    title: 'Diagnóstico Gratis',
    description: '¿No sabes qué tiene? Lo revisamos sin compromiso y te damos el presupuesto real.',
    icon: ShieldAlert,
    price: 'Gratis',
    color: 'bg-red-500',
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-24 bg-secondary/30" data-testid="services-section">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <h2 className="text-primary font-bold tracking-widest uppercase text-sm">Nuestra Experiencia</h2>
          <h3 className="text-4xl md:text-5xl font-bold" data-testid="services-title">Servicios Especializados</h3>
          <p className="text-muted-foreground max-w-2xl">
            Contamos con las herramientas más modernas para reparar tu equipo con precisión quirúrgica.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-background/80 backdrop-blur-lg p-6 rounded-[2rem] hover:shadow-2xl hover:shadow-primary/5 transition-all group border border-border"
              data-testid={`service-card-${index}`}
            >
              <div className={`w-14 h-14 ${service.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg rotate-3 group-hover:rotate-0 transition-transform`}>
                <service.icon className="text-white w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold mb-3">{service.title}</h4>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {service.description}
              </p>
              <div className="flex items-center justify-between mt-auto pt-6 border-t border-border/50">
                <span className="font-bold text-primary">{service.price}</span>
                <a 
                  href="https://wa.me/5214931420507" 
                  className="text-sm font-bold text-muted-foreground hover:text-primary transition-colors"
                  data-testid={`service-consult-${index}`}
                >
                  Consultar →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
