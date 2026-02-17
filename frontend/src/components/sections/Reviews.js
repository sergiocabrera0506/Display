import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Carlos Mendoza',
    role: 'Cliente Satisfecho',
    text: 'Cambiaron la pantalla de mi iPhone en solo 40 minutos. El acabado es perfecto, parece salido de fábrica. ¡Altamente recomendados!',
    avatar: 'https://i.pravatar.cc/150?u=carlos',
  },
  {
    name: 'Laura Sofía',
    role: 'Compradora VIP',
    text: 'Tienen las mejores fundas de la ciudad. Compré un smartwatch y me ayudaron a configurarlo todo. La atención por WhatsApp es excelente.',
    avatar: 'https://i.pravatar.cc/150?u=laura',
  },
  {
    name: 'Andrés Rojas',
    role: 'Cliente Fiel',
    text: 'Llevé mi celular mojado y pensé que no tenía arreglo. Lograron salvar toda mi información. Son unos magos en lo que hacen.',
    avatar: 'https://i.pravatar.cc/150?u=andres',
  },
];

export default function Reviews() {
  return (
    <section id="resenas" className="py-8 md:py-12 bg-brand-light" data-testid="reviews-section">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center gap-2 md:gap-4 mb-6 md:mb-16">
          <h2 className="text-brand-red font-bold tracking-widest uppercase text-xs md:text-sm">Testimonios</h2>
          <h3 className="text-2xl md:text-4xl lg:text-5xl font-bold text-brand-blue" data-testid="reviews-title">Lo que dicen nuestros clientes</h3>
          <p className="text-gray-600 max-w-2xl text-sm md:text-base">
            La confianza se gana con cada tornillo ajustado y cada cliente sonriente.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-brand-blue/5 border border-gray-200 relative group"
              data-testid={`review-card-${index}`}
            >
              <Quote className="absolute top-8 right-8 w-10 h-10 text-brand-red/10 group-hover:text-brand-red/20 transition-colors" />
              
              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 fill-brand-red text-brand-red" />
                ))}
              </div>
              
              <p className="text-gray-600 leading-relaxed mb-8 italic">
                "{review.text}"
              </p>
              
              <div className="flex items-center gap-4">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-14 h-14 rounded-2xl object-cover"
                />
                <div>
                  <h4 className="font-bold text-brand-blue">{review.name}</h4>
                  <p className="text-xs text-brand-red font-bold">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 bg-white p-8 md:p-12 rounded-[3rem] flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left border border-gray-200 shadow-lg">
          <div className="flex flex-col gap-2">
            <h4 className="text-3xl font-bold italic text-brand-blue">¿Eres nuestro próximo cliente feliz?</h4>
            <p className="text-gray-600">Escríbenos ahora y recibe un diagnóstico gratuito hoy mismo.</p>
          </div>
          <a
            href="https://wa.me/5214931420507"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-red text-white px-10 py-5 rounded-2xl font-bold text-xl shadow-2xl shadow-brand-red/40 hover:scale-105 active:scale-95 transition-all whitespace-nowrap"
            data-testid="reviews-cta"
          >
            Hablar por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
