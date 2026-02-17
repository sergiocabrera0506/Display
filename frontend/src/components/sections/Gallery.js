import { motion } from 'framer-motion';
import { Camera, CheckCircle } from 'lucide-react';

const galleryItems = [
  {
    image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&q=80&w=600',
    title: 'Cambio de Pantalla iPhone',
    description: 'Pantalla OLED original restaurada',
  },
  {
    image: 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&q=80&w=600',
    title: 'Reparación Samsung Galaxy',
    description: 'Reemplazo de batería y centro de carga',
  },
  {
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=600',
    title: 'Mantenimiento Preventivo',
    description: 'Limpieza interna y optimización',
  },
  {
    image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&q=80&w=600',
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
    <section id="galeria" className="py-8 md:py-12 bg-secondary/30" data-testid="gallery-section">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center gap-2 md:gap-4 mb-6 md:mb-16">
          <div className="flex items-center gap-2 bg-primary/10 text-primary px-3 py-1.5 md:px-4 md:py-2 rounded-full">
            <Camera className="w-3.5 h-3.5 md:w-4 md:h-4" />
            <span className="text-xs md:text-sm font-bold tracking-wide uppercase">Nuestro Trabajo</span>
          </div>
          <h3 className="text-2xl md:text-4xl lg:text-5xl font-bold" data-testid="gallery-title">Galería de Trabajos</h3>
          <p className="text-muted-foreground max-w-2xl text-sm md:text-base">
            Mira algunos de los trabajos que hemos realizado. Cada reparación es un compromiso con la calidad.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-xl md:rounded-[2rem] cursor-pointer"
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

        <div className="mt-6 md:mt-12 text-center">
          <a
            href="https://wa.me/5214931420507"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 md:px-8 md:py-4 rounded-xl md:rounded-2xl font-bold text-sm md:text-base hover:opacity-90 transition-opacity"
            data-testid="gallery-cta"
          >
            ¿Tienes un proyecto? Contáctanos
          </a>
        </div>
      </div>
    </section>
  );
}
