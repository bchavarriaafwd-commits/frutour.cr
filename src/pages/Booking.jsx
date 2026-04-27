import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Bed, ArrowLeft, Compass, ArrowDown } from "lucide-react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import ZonaFilter from "../components/ZonaFilter";
import HospedajeCard from "../components/HospedajeCard";
import { hospedajes } from "../data/hospedajes";

// Imports de imágenes
import sanMateoImg from "../assets/images/san-mateo.jpg";
import orotinaImg from "../assets/images/WhatsApp Image 2026-04-19 at 4.15.07 PM.jpeg";

const categoriasBooking = [
  { id: "todos", label: "Todos los hospedajes" },
  { id: "hoteles", label: "Hoteles & Cabinas", tags: ["hotel", "boutique"] },
  { id: "villas", label: "Airbnb & Villas", tags: ["villa"] },
  { id: "rural", label: "Lodges & Retiros", tags: ["rural"] },
];

export default function Booking() {
  const [searchParams, setSearchParams] = useSearchParams();
  const cantonParam = searchParams.get("zona") || "orotina";
  
  const [cantonActivo, setCantonActivo] = useState(cantonParam === "todos" ? "orotina" : cantonParam);
  const [categoriaActiva, setCategoriaActiva] = useState("todos");

  function handleCantonChange(canton) {
    setCantonActivo(canton);
    setSearchParams({ zona: canton });
    setCategoriaActiva("todos");
  }

  const filtrados = hospedajes.filter((h) => {
    const matchCanton = h.zonaId.startsWith(cantonActivo);
    
    if (categoriaActiva === "todos") return matchCanton;
    
    const catData = categoriasBooking.find(c => c.id === categoriaActiva);
    const matchCategoria = h.tags?.some(tag => catData.tags.includes(tag));
    
    return matchCanton && matchCategoria;
  });

  const activeBanner = cantonActivo === "san-mateo" ? sanMateoImg : orotinaImg;
  const activeTitle = cantonActivo === "san-mateo" ? "Hospedaje en San Mateo" : "Hospedaje en Orotina";
  const activePosition = cantonActivo === "san-mateo" ? "object-center" : "object-[center_22%]";
  const activeSubtitle = cantonActivo === "san-mateo" 
      ? "Descansá rodeado de la brisa y naturaleza de las montañas y ríos."
      : "Tu punto de partida ideal con sabor a fruta para la playa y aventuras.";

  // Scroll function to navigate to filters smoothly
  const scrollToFilters = (e) => {
    e.preventDefault();
    const element = document.getElementById("filtros");
    if (element) {
      // Offset by roughly header height (70px) so it doesn't get covered
      const y = element.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 flex items-center justify-between bg-white/90 backdrop-blur-md border-b border-gray-100 px-6 py-4 md:px-10">
        <Link to="/" className="flex items-center gap-3 text-tierra hover:text-mango transition-colors">
          <ArrowLeft className="h-5 w-5" />
          <span className="font-heading text-lg font-black uppercase italic">Frutour<span className="text-mango">.</span></span>
        </Link>
        <Link
          to={`/explorar?zona=${cantonActivo}`}
          className="inline-flex items-center gap-2 rounded-full bg-guayaba/10 px-4 py-2 text-sm font-semibold text-guayaba hover:bg-guayaba/20 transition-colors"
        >
          <Compass className="h-4 w-4" />
          Ver Atractivos
        </Link>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 md:px-8">
      
      {/* Dynamic Banner */}
      <div className="relative w-full h-[35vh] min-h-[250px] md:h-[40vh] rounded-[2rem] overflow-hidden mb-10 shadow-lg bg-gray-900 border border-white/10 group">
        <AnimatePresence mode="wait">
          <motion.img
            key={cantonActivo}
            src={activeBanner}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`absolute inset-0 w-full h-full object-cover ${activePosition}`}
            alt={`Banner de ${activeTitle}`}
          />
        </AnimatePresence>
        
        {/* Floating Scroll Arrow */}
        <div className="absolute bottom-6 right-6 z-10">
          <a
            href="#filtros"
            onClick={scrollToFilters}
            className="flex items-center justify-center p-3 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white hover:text-tierra transition-all shadow-lg animate-bounce hover:scale-110"
            title="Ir a hospedajes"
          >
            <ArrowDown className="h-5 w-5" />
          </a>
        </div>
      </div>

      <motion.div
        id="filtros"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mb-8"
      >
        <LayoutGroup>
          <ZonaFilter 
            cantonActivo={cantonActivo} 
            onCantonChange={handleCantonChange} 
            categoriaActiva={categoriaActiva}
            onCategoriaChange={setCategoriaActiva}
            categorias={categoriasBooking}
          />
        </LayoutGroup>
      </motion.div>

      <AnimatePresence mode="wait">
        {filtrados.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="rounded-2xl bg-guanabana p-12 text-center"
          >
            <p className="text-tierra-light/60">
              No se encontraron hospedajes para esta categoría.
            </p>
          </motion.div>
        ) : (
          <motion.div
            key={`${cantonActivo}-${categoriaActiva}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtrados.map((h, i) => (
              <HospedajeCard key={h.id} hospedaje={h} index={i} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-center text-sm text-tierra-light/50"
      >
        Mostrando {filtrados.length} de {hospedajes.length} hospedajes
      </motion.p>
    </main>
    </>
  );
}
