import { motion } from 'framer-motion';
import { ShoppingBag, Star, ArrowRight } from 'lucide-react';

const products = [
  {
    name: 'Fundas Premium Carbon',
    category: 'Fundas',
    price: '$299 MXN',
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&q=80&w=400',
    tag: 'Popular',
  },
  {
    name: 'Audífonos Bluetooth Pro',
    category: 'Audio',
    price: '$599 MXN',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400',
    tag: 'Nuevo',
  },
  {
    name: 'Smartwatch Series S',
    category: 'Relojes',
    price: '$1,599 MXN',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400',
    tag: 'Elite',
  },
  {
    name: 'Cargadores Super-Fast',
    category: 'Energía',
    price: '$249 MXN',
    image: 'https://images.unsplash.com/photo-1619130639343-9828236df5cc?auto=format&fit=crop&q=80&w=400',
    tag: 'Essential',
  },
];

export default function Accessories() {
  return (
    <section id="accesorios" className="py-24" data-testid="accessories-section">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div className="flex flex-col gap-4">
            <h2 className="text-primary font-bold tracking-widest uppercase text-sm">Catálogo Premium</h2>
            <h3 className="text-4xl md:text-5xl font-bold" data-testid="accessories-title">Accesorios de Élite</h3>
            <p className="text-muted-foreground max-w-xl">
              Complementa tu estilo con nuestra selección curada de gadgets y protección de alto nivel.
            </p>
          </div>
          <a
            href="https://wa.me/5214931420507"
            className="group flex items-center gap-2 font-bold text-primary hover:gap-3 transition-all"
            data-testid="view-catalog-link"
          >
            Ver catálogo completo <ArrowRight className="w-5 h-5" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
              data-testid={`product-card-${index}`}
            >
              <div className="relative overflow-hidden rounded-[2.5rem] bg-muted aspect-square mb-6">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-background/90 px-4 py-1.5 rounded-full text-xs font-bold shadow-lg">
                  {product.tag}
                </div>
                <button className="absolute bottom-4 right-4 w-12 h-12 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center shadow-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                  <ShoppingBag className="w-5 h-5" />
                </button>
              </div>
              <div className="px-2">
                <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider mb-1">{product.category}</p>
                <h4 className="text-lg font-bold mb-2">{product.name}</h4>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-primary">{product.price}</span>
                  <div className="flex text-yellow-400">
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
