/**
 * ============================================
 * APP.JS - ARCHIVO PRINCIPAL
 * ============================================
 * 
 * ESTRUCTURA DE LA PÁGINA:
 * 1. Navbar - Menú de navegación (./components/sections/Navbar.js)
 * 2. Hero - Sección principal (./components/sections/Hero.js)
 * 3. Services - Lista de servicios y precios (./components/sections/Services.js)
 * 4. Accessories - Productos/accesorios (./components/sections/Accessories.js)
 * 5. Gallery - Galería de trabajos (./components/sections/Gallery.js)
 * 6. Location - Mapa y ubicación (./components/sections/Location.js)
 * 7. Reviews - Testimonios de clientes (./components/sections/Reviews.js)
 * 8. Footer - Pie de página con redes sociales (./components/sections/Footer.js)
 * 
 * ============================================
 */

import "@/App.css";
import Hero from "./components/sections/Hero";
import Services from "./components/sections/Services";
import Accessories from "./components/sections/Accessories";
import Gallery from "./components/sections/Gallery";
import Location from "./components/sections/Location";
import Reviews from "./components/sections/Reviews";
import Certificates from "./components/sections/Certificates";
import Footer from "./components/sections/Footer";
import Navbar from "./components/sections/Navbar";

function App() {
  return (
    <div className="App min-h-screen bg-background text-foreground">
      {/* ========== NAVEGACIÓN ========== */}
      <Navbar />
      
      {/* ========== SECCIÓN HERO/PRINCIPAL ========== */}
      <Hero />
      
      {/* ========== SERVICIOS Y PRECIOS ========== */}
      <Services />
      
      {/* ========== ACCESORIOS/PRODUCTOS ========== */}
      <Accessories />
      
      {/* ========== GALERÍA DE TRABAJOS ========== */}
      <Gallery />
      
      {/* ========== UBICACIÓN/MAPA ========== */}
      <Location />
      
      {/* ========== TESTIMONIOS/RESEÑAS ========== */}
      <Reviews />
      
      {/* ========== CERTIFICADOS DE TÉCNICOS ========== */}
      <Certificates />
      
      {/* ========== PIE DE PÁGINA ========== */}
      <Footer />
    </div>
  );
}

export default App;
