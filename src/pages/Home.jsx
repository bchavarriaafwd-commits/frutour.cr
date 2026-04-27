import HeroCarousel from "../components/HeroCarousel";
import RutasSection from "../components/RutasSection";
import AtractivosSection from "../components/AtractivosSection";
import GastronomiaSection from "../components/GastronomiaSection";
import AlojamientoSection from "../components/AlojamientoSection";
import InstitucionalSection from "../components/InstitucionalSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="w-full overflow-x-hidden">
      {/* Hero — pantalla completa como portón de entrada */}
      <div className="h-screen">
        <HeroCarousel />
      </div>

      {/* Sección 1: Conectividad / Rutas */}
      <RutasSection />

      {/* Sección 2: Catálogo de Atractivos */}
      <AtractivosSection />

      {/* Sección 3: Guía Gastronómica */}
      <GastronomiaSection />

      {/* Sección 4: Guía de Alojamiento */}
      <AlojamientoSection />

      {/* Sección 5: Respaldo Institucional */}
      <InstitucionalSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
