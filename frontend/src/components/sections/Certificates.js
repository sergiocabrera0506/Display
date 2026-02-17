/**
 * ============================================
 * SECCIÓN: CERTIFICADOS DE TÉCNICOS
 * ============================================
 * 
 * EDITAR AQUÍ:
 * - Lista de técnicos: Líneas 22-55
 * - Cada técnico tiene: name, role, certifications, image
 * - Color del pie de imagen: Línea 85 (bg-brand-red o bg-brand-blue)
 * 
 * AGREGAR NUEVO TÉCNICO:
 * Copiar y pegar un bloque como este:
 * {
 *   name: 'Nombre del Técnico',
 *   role: 'Especialidad',
 *   certifications: ['Certificación 1', 'Certificación 2'],
 *   image: 'URL de imagen',
 * },
 * 
 * ============================================
 */

import { motion } from 'framer-motion';
import { Award, BadgeCheck, Shield } from 'lucide-react';

/* ========== LISTA DE TÉCNICOS CERTIFICADOS ========== */
/* EDITAR: Agregar o modificar técnicos aquí */
const technicians = [
  {
    name: 'Carlos Hernández',
    role: 'Técnico Senior',
    certifications: ['Apple Certified', 'Samsung Authorized'],
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
    years: '8 años de experiencia',
  },
  {
    name: 'María González',
    role: 'Especialista en Software',
    certifications: ['Google Certified', 'Microsoft Partner'],
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
    years: '5 años de experiencia',
  },
  {
    name: 'Roberto Martínez',
    role: 'Experto en Microsoldadura',
    certifications: ['iFixit Pro', 'Huawei Certified'],
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400',
    years: '10 años de experiencia',
  },
  {
    name: 'Ana López',
    role: 'Técnica de Diagnóstico',
    certifications: ['Xiaomi Authorized', 'LG Certified'],
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400',
    years: '6 años de experiencia',
  },
];

export default function Certificates() {
  return (
    <section id="certificados" className="py-24 bg-white" data-testid="certificates-section">
      <div className="container mx-auto px-4 md:px-6">
        {/* ========== ENCABEZADO ========== */}
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <div className="flex items-center gap-2 bg-brand-red/10 text-brand-red px-4 py-2 rounded-full">
            <Award className="w-4 h-4" />
            <span className="text-sm font-bold tracking-wide uppercase">Equipo Certificado</span>
          </div>
          <h3 className="text-4xl md:text-5xl font-bold text-brand-blue" data-testid="certificates-title">
            Técnicos Profesionales
          </h3>
          <p className="text-gray-600 max-w-2xl">
            Nuestro equipo cuenta con las certificaciones más reconocidas de la industria para garantizar reparaciones de calidad.
          </p>
        </div>

        {/* ========== GRID DE TÉCNICOS ========== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {technicians.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
              data-testid={`technician-card-${index}`}
            >
              {/* Imagen del técnico */}
              <div className="relative overflow-hidden rounded-t-[2rem]">
                <img
                  src={tech.image}
                  alt={tech.name}
                  className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Badge de verificado */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg">
                  <BadgeCheck className="w-6 h-6 text-brand-blue" />
                </div>
              </div>
              
              {/* ========== PIE DE IMAGEN CON COLOR ========== */}
              {/* EDITAR: Cambiar bg-brand-red por bg-brand-blue si prefieres azul */}
              <div className="bg-brand-red text-white p-6 rounded-b-[2rem]">
                <h4 className="text-xl font-bold mb-1">{tech.name}</h4>
                <p className="text-white/80 text-sm mb-3">{tech.role}</p>
                
                {/* Años de experiencia */}
                <div className="flex items-center gap-2 mb-4">
                  <Shield className="w-4 h-4 text-white/70" />
                  <span className="text-sm text-white/70">{tech.years}</span>
                </div>
                
                {/* Certificaciones */}
                <div className="flex flex-wrap gap-2">
                  {tech.certifications.map((cert, i) => (
                    <span
                      key={i}
                      className="bg-white/20 text-white text-xs px-3 py-1 rounded-full font-medium"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ========== BANNER DE CONFIANZA ========== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-brand-light rounded-[2rem] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-brand-blue rounded-2xl flex items-center justify-center">
              <Award className="w-8 h-8 text-white" />
            </div>
            <div>
              <h4 className="text-2xl font-bold text-brand-blue">+500 Reparaciones Exitosas</h4>
              <p className="text-gray-600">Clientes satisfechos cada mes</p>
            </div>
          </div>
          <div className="flex gap-8">
            <div className="text-center">
              <p className="text-3xl font-bold text-brand-red">98%</p>
              <p className="text-sm text-gray-600">Satisfacción</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-brand-blue">24h</p>
              <p className="text-sm text-gray-600">Garantía Express</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-brand-red">100%</p>
              <p className="text-sm text-gray-600">Piezas Originales</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
