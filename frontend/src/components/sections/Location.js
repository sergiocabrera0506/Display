/**
 * ============================================
 * SECCIÓN: VISÍTANOS / UBICACIÓN
 * ============================================
 * 
 * EDITAR AQUÍ:
 * - Coordenadas del mapa: Línea 15-16 (LAT, LNG)
 * - Título principal: Línea 45
 * - Descripción: Línea 50
 * - Horario de atención: Línea 58
 * - Botón de WhatsApp: Línea 66
 * - Zoom del mapa: Línea 78 (z=16)
 * 
 * ============================================
 */

import { motion } from 'framer-motion';
import { Clock, MessageSquare, MapPin } from 'lucide-react';

// ========== COORDENADAS DEL MAPA ==========
// Cambiar estas coordenadas para mover el marcador en el mapa
const LAT = 17.05960654950492;
const LNG = -96.73417552935425;
// ==========================================

export default function Location() {
  // URL del mapa de Google embebido
  const mapUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3000!2d${LNG}!3d${LAT}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDAzJzM0LjYiTiA5NsKwNDQnMDMuMCJX!5e0!3m2!1ses!2smx!4v1234567890!5m2!1ses!2smx`;
  
  // URL para abrir en Google Maps directamente
  const googleMapsLink = `https://www.google.com/maps?q=${LAT},${LNG}`;

  return (
    <section id="visitanos" className="py-24 bg-brand-light" data-testid="location-section">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* ========== CONTENIDO IZQUIERDO ========== */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            {/* EDITAR: Etiqueta superior */}
            <span className="text-brand-red font-bold tracking-widest uppercase text-sm">
              Visítanos
            </span>
            
            {/* EDITAR: Título principal */}
            <h3 className="text-4xl md:text-5xl font-bold text-brand-blue leading-tight italic" data-testid="location-title">
              Tu equipo merece lo mejor. Ven a vernos.
            </h3>
            
            {/* EDITAR: Descripción */}
            <p className="text-gray-600 text-lg leading-relaxed">
              Estamos ubicados en el corazón de la ciudad. Equipados con tecnología de punta para cuidar tu dispositivo.
            </p>
            
            {/* ========== HORARIO DE ATENCIÓN ========== */}
            {/* EDITAR: Cambiar días y horas aquí */}
            <div className="flex items-start gap-4 mt-4">
              <div className="w-3 h-3 rounded-full bg-brand-blue mt-2"></div>
              <div>
                <h4 className="font-bold text-brand-blue text-lg">Horario de Atención</h4>
                <p className="text-gray-600">Domingo a Jueves : 8:00 AM - 7:00 PM</p>
                <p className="text-gray-600">Viernes : 8:00 AM - 4:00 PM</p>
                <p className="text-gray-600">Sabado C: 8:00 AM - 4:00 PM</p>
              </div>
            </div>

            {/* ========== BOTÓN DE CONTACTO ========== */}
            {/* EDITAR: Número de WhatsApp en el href */}
            <a
              href="https://wa.me/5214931420507"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-3 bg-brand-blue text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-brand-blue/90 transition-all w-fit shadow-lg shadow-brand-blue/30"
              data-testid="location-cta"
            >
              <MessageSquare className="w-5 h-5" />
              Escríbenos para una cita
            </a>
          </motion.div>

          {/* ========== MAPA DE GOOGLE ========== */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden border-4 border-white">
              {/* EDITAR: Zoom del mapa cambiando z=16 a otro valor (14-20) */}
              <iframe
                src={`https://maps.google.com/maps?q=${LAT},${LNG}&z=16&output=embed`}
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Display"
                className="w-full"
                data-testid="google-map"
              ></iframe>
              
              {/* Botón para ampliar mapa */}
              <a
                href={googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-4 left-4 bg-white px-4 py-2 rounded-lg shadow-md text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                data-testid="expand-map-btn"
              >
                <MapPin className="w-4 h-4" />
                Ampliar el mapa
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
