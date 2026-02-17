import { motion } from 'framer-motion';
import { Camera, CheckCircle } from 'lucide-react';

const galleryItems = [
  {
    image: 'https://images.unsplash.com/photo-1580910051074-3eb694886f8b?auto=format&fit=crop&q=80&w=600',
    title: 'Cambio de Pantalla iPhone',
    description: 'Pantalla OLED original restaurada',
  },
  {
    image: 'https://images.unsplash.com/photo-1597673030062-0a0f1a801a31?auto=format&fit=crop&q=80&w=600',
    title: 'Reparación Samsung Galaxy',
    description: 'Reemplazo de batería y centro de carga',
  },
  {
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=600',
    title: 'Mantenimiento Preventivo',
    description: 'Limpieza interna y optimización',
  },
  {
    image: 'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&q=80&w=600',
    title: 'Recuperación de Datos',
    description: 'Rescate de información importante',
  },
  {
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=600',
    title: 'Reparación Xiaomi',
    description: 'Cambio de micrófono y altavoz',
  },
  {
    image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?auto=format&fit=crop&q=80&w=600',
    title: 'Tablet iPad Pro',
    description: 'Reemplazo de pantalla táctil',
  },
];

export default function Gallery() {
  return (
    <section id="galeria" className="py-24 bg-secondary/30" data-testid="gallery-section">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <div className="flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full">
            <Camera className="w-4 h-4" />
            <span className="text-sm font-bold tracking-wide uppercase">Nuestro Trabajo</span>
          </div>
          <h3 className="text-4xl md:text-5xl font-bold" data-testid="gallery-title">Galería de Trabajos</h3>
          <p className="text-muted-foreground max-w-2xl">
            Mira algunos de los trabajos que hemos realizado. Cada reparación es un compromiso con la calidad.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-[2rem] cursor-pointer"
              data-testid={`gallery-item-${index}`}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-green-400 text-sm font-medium">Completado</span>
                  </div>
                  <h4 className="text-white text-xl font-bold mb-1">{item.title}</h4>
                  <p className="text-white/80 text-sm">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="https://wa.me/5214931420507"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-2xl font-bold hover:opacity-90 transition-opacity"
            data-testid="gallery-cta"
          >
            ¿Tienes un proyecto? Contáctanos
          </a>
        </div>
      </div>
    </section>
  );
}
