import "@/App.css";
import Hero from "./components/sections/Hero";
import Services from "./components/sections/Services";
import Accessories from "./components/sections/Accessories";
import Gallery from "./components/sections/Gallery";
import Reviews from "./components/sections/Reviews";
import Footer from "./components/sections/Footer";
import Navbar from "./components/sections/Navbar";

function App() {
  return (
    <div className="App min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <Services />
      <Accessories />
      <Gallery />
      <Reviews />
      <Footer />
    </div>
  );
}

export default App;
