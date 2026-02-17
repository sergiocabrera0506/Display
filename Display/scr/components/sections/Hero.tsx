import { motion } from 'framer-motion';
import { ChevronRight, MessageSquare, ShieldCheck, Zap, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 transform origin-top-right -z-10" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10" />
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-8"
          >
            <div className="flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full w-fit">
              <Star className="w-4 h-4 fill-primary" />
              <span className="text-sm font-bold tracking-wide uppercase">Líderes en Reparación Local</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold leading-[1.1]">
              Tu Celular, <br />
              <span className="text-gradient">Como Nuevo</span> <br />
              en Minutos.
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
              En <span className="font-bold text-foreground">Display</span>, resucitamos tu smartphone con piezas premium y técnicos certificados. Pantallas, baterías y más.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/your-number"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group"
              >
                Cotizar por WhatsApp
                <MessageSquare className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#servicios"
                className="bg-secondary text-foreground px-8 py-4 rounded-2xl font-bold text-lg border border-border hover:bg-muted transition-all flex items-center justify-center gap-2"
              >
                Ver Servicios
                <ChevronRight className="w-5 h-5" />
              </a>
            </div>
            
            <div className="flex items-center gap-8 pt-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <ShieldCheck className="text-accent w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold">Piezas Premium</p>
                  <p className="text-xs text-muted-foreground">Originales y Grado A</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Zap className="text-primary w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold">Servicio Express</p>
                  <p className="text-xs text-muted-foreground">Mismo día</p>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 w-full aspect-square max-w-xl mx-auto">
              <img
                src="https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&q=80&w=800"
                alt="Reparación de Celular"
                className="w-full h-full object-cover rounded-[3rem] shadow-2xl rotate-3"
              />
              {/* Floating Cards */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-8 -right-8 glass p-6 rounded-2xl shadow-xl z-20 hidden md:block"
              >
                <p className="text-sm font-bold">Pantallas iPhone</p>
                <p className="text-xs text-muted-foreground">Desde $49.00</p>
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-8 -left-8 glass p-6 rounded-2xl shadow-xl z-20 hidden md:block"
              >
                <p className="text-sm font-bold">Baterías</p>
                <p className="text-xs text-muted-foreground">Carga al 100% hoy</p>
              </motion.div>
            </div>
            {/* Background Blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-primary/20 to-accent/20 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}