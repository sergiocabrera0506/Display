# Display - Centro de Reparación de Celulares

## Problema Original
Migrar y mejorar el código del repositorio https://github.com/sergiocabrera0506/Display.git para una página de publicidad de un local de reparación de celulares.

## Requerimientos del Usuario
- Moneda en pesos mexicanos (MXN)
- Servicios y precios:
  - Cambio de Pantalla: $700 - $2,000 MXN
  - Cambio de Batería: $750 MXN
  - Centro de Carga: $250 MXN
  - Cambio de Micrófono: $200 MXN
  - Mantenimiento de Hardware: $200 MXN
  - Instalación de Software: $50 MXN
  - Diagnóstico Gratis
- Número de contacto: +52 1 493 142 0507
- Galería de trabajos realizados
- Iconos de redes sociales en footer (Instagram, TikTok, Facebook, WhatsApp)
- Paleta de colores: Azul #002455, Rojo #DC0000, Blanco
- Sección "Visítanos" con mapa de Google Maps
- Coordenadas: 17.05960654950492, -96.73417552935425

## Arquitectura
- Frontend: React.js con Tailwind CSS
- Animaciones: Framer Motion
- Iconos: Lucide React
- Diseño: Landing page responsiva

## Lo Implementado (Enero 2026)
- [x] Hero section con CTA de WhatsApp (botón rojo)
- [x] Sección de 7 servicios con precios en MXN (precios en rojo)
- [x] Sección de accesorios con precios en MXN
- [x] Galería de trabajos (6 items)
- [x] Sección "Visítanos" con mapa de Google Maps
- [x] Sección de testimonios/reseñas (estrellas rojas)
- [x] **Sección de Certificados de Técnicos** (pie de imagen rojo)
- [x] Footer con redes sociales (Instagram, TikTok, Facebook, WhatsApp)
- [x] Navbar responsivo con menú móvil (botón WhatsApp rojo)
- [x] Paleta de colores: Azul #002455, Rojo #DC0000, Blanco
- [x] Detalles rojos en toda la página
- [x] Comentarios de documentación en el código

## Guía de Edición de Archivos

### Colores de Marca
- Archivo: `/app/frontend/tailwind.config.js` (líneas 26-28)
- Variables: brand-blue, brand-red, brand-light

### Servicios y Precios
- Archivo: `/app/frontend/src/components/sections/Services.js`
- Array de servicios: Líneas 30-75

### Ubicación/Mapa
- Archivo: `/app/frontend/src/components/sections/Location.js`
- Coordenadas: Líneas 20-22 (LAT, LNG)
- Horario: Línea 58

### Certificados de Técnicos
- Archivo: `/app/frontend/src/components/sections/Certificates.js`
- Lista de técnicos: Líneas 25-55
- Color del pie de imagen: Línea 105 (bg-brand-red)

### Redes Sociales
- Archivo: `/app/frontend/src/components/sections/Footer.js`
- Instagram: Línea 81
- TikTok: Línea 102
- Facebook: Línea 115
- WhatsApp: Línea 128

### Número de Teléfono
- Buscar: `5214931420507` en todos los archivos
- Archivos principales: Navbar.js, Hero.js, Location.js, Footer.js

## User Personas
- Clientes locales que necesitan reparación de celulares
- Personas buscando accesorios de calidad
- Usuarios que prefieren contacto por WhatsApp

## Backlog / Próximos Pasos
- P1: Agregar URLs reales de redes sociales cuando el cliente las proporcione
- P2: Integrar formulario de contacto
- P3: Agregar más fotos reales de trabajos a la galería
- P4: Implementar modo oscuro/claro toggle
