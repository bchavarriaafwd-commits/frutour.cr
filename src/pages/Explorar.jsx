import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Compass, ArrowLeft, Bed, BookOpen, Users, Sprout, Map as MapIcon, ChevronDown, ArrowDown } from "lucide-react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import ZonaFilter from "../components/ZonaFilter";
import LugarCard from "../components/LugarCard";
import { lugares } from "../data/lugares";

// Imports de imágenes
import sanMateoImg from "../assets/images/san-mateo.jpg";
import orotinaImg from "../assets/images/WhatsApp Image 2026-04-19 at 4.15.07 PM.jpeg";

const infoCantones = {
  orotina: {
    titulo: "La Ciudad de las Frutas",
    intro: "Orotina se presenta como un oasis de frescura y color en el Pacífico Central, un lugar donde el tiempo parece detenerse bajo la sombra de sus árboles frutales.",
    items: [
      { icon: BookOpen, title: "Historia", text: "El nombre rinde honor al Rey indígena Gurutina. Su desarrollo despegó con la llegada del Ferrocarril al Pacífico a finales del siglo XIX. Se fundó oficialmente como cantón en 1908." },
      { icon: Users, title: "Nuestra Gente", text: "Conocidos por su hospitalidad «calurosa», los orotinenses son orgullosos herederos de una tradición agrícola. La cultura local se refleja en instituciones emblemáticas como su premiada Banda Comunal." },
      { icon: Sprout, title: "Economía", text: "Es el corazón frutícola de Costa Rica (mango, sandía y frutas tropicales). El histórico Mercado Municipal es el epicentro del comercio local." },
      { icon: MapIcon, title: "Enfoque Turístico", text: "Puerta de entrada al Pacífico, destaca por el Festival de la Fruta (en mayo) y senderos naturales como el Cerro del Chompipe, ideal para vistas panorámicas." }
    ]
  },
  "san-mateo": {
    titulo: "Tierra de Oro y Tradiciones",
    intro: "Un rincón de historia viva, donde las leyendas mineras y el aire de campo se fusionan para ofrecer una experiencia auténtica de turismo rural.",
    items: [
      { icon: BookOpen, title: "Historia", text: "Escenario del primer ciclo minero de Costa Rica en los Montes del Aguacate (1821) y punto vital de sesteo en el antiguo Camino de Carretas. Fundado en 1868." },
      { icon: Users, title: "Nuestra Gente", text: "Los mateeños conservan una identidad profundamente campesina y resiliente. Apuestan por preservar sus costumbres y el arraigo a la tierra mediante turismo rural comunitario." },
      { icon: Sprout, title: "Economía", text: "Su base es esencialmente agropecuaria, con un enfoque fuerte en la ganadería de engorde y el cultivo de frutales especializados como el marañón y el café." },
      { icon: MapIcon, title: "Enfoque Turístico", text: "Destino ineludible para los amantes de la historia y el agua dulce. Sus principales joyas son las antiguas Minas del Aguacate y refrescantes parajes como Poza la Arcilla." }
    ]
  }
};

const categoriasExplorar = [
  { id: "todos", label: "Todos los destinos" },
  { id: "naturaleza", label: "Naturaleza & Aventura", tags: ["naturaleza", "ríos", "aventura", "ciclismo", "senderismo", "fauna", "recreación", "acuático", "mirador", "eco-turismo"] },
  { id: "gastronomia", label: "Gastronomía", tags: ["gastronomía", "casual", "tradicional", "vinos"] },
  { id: "cultura", label: "Cultura & Historia", tags: ["cultura", "historia", "agroturismo"] },
];

export default function Explorar() {
  const [searchParams, setSearchParams] = useSearchParams();
  const cantonParam = searchParams.get("zona") || "orotina";
  
  const [cantonActivo, setCantonActivo] = useState(cantonParam === "todos" ? "orotina" : cantonParam);
  const [categoriaActiva, setCategoriaActiva] = useState("todos");
  
  const [showInfo, setShowInfo] = useState(false);

  function handleCantonChange(canton) {
    setCantonActivo(canton);
    setSearchParams({ zona: canton });
    setCategoriaActiva("todos");
    setShowInfo(false);
  }

  const filtrados = lugares.filter((l) => {
    const matchCanton = l.zonaId.startsWith(cantonActivo);
    
    if (categoriaActiva === "todos") return matchCanton;
    
    const catData = categoriasExplorar.find(c => c.id === categoriaActiva);
    const matchCategoria = l.tags?.some(tag => catData.tags.includes(tag));
    
    return matchCanton && matchCategoria;
  });

  const activeBanner = cantonActivo === "san-mateo" ? sanMateoImg : orotinaImg;
  const activeTitle = cantonActivo === "san-mateo" ? "San Mateo" : "Orotina";
  const activePosition = cantonActivo === "san-mateo" ? "object-center" : "object-[center_22%]";
  const activeSubtitle = cantonActivo === "san-mateo" 
      ? "Naturaleza, aventura y bienestar en un paraíso escondido."
      : "La cuna del mango, agroturismo vibrante y cultura tropical.";

  const infoActiva = infoCantones[cantonActivo === "san-mateo" ? "san-mateo" : "orotina"];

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
          to={`/booking?zona=${cantonActivo}`}
          className="inline-flex items-center gap-2 rounded-full bg-mango/10 px-4 py-2 text-sm font-semibold text-mango hover:bg-mango/20 transition-colors"
        >
          <Bed className="h-4 w-4" />
          Ver Hospedajes
        </Link>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 md:px-8">
      
      {/* Dynamic Banner */}
      <div className="relative w-full h-[35vh] min-h-[250px] md:h-[40vh] rounded-[2rem] overflow-hidden mb-8 shadow-lg bg-gray-900 border border-white/10 group">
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
            title="Ir a destinos"
          >
            <ArrowDown className="h-5 w-5" />
          </a>
        </div>
      </div>

      {/* Info del Cantón Desplegable */}
      <motion.div layout className="mb-12 bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
        <button 
          onClick={() => setShowInfo(!showInfo)}
          className="w-full flex items-center justify-between p-6 px-8 md:p-8 md:px-10 text-left focus:outline-none focus-visible:bg-gray-50 transition-colors hover:bg-gray-50/50"
        >
          <div>
            <span className="text-sm font-bold text-mango tracking-widest uppercase mb-1 block">Conoce más sobre</span>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-tierra">
              {infoActiva.titulo}
            </h2>
          </div>
          <motion.div 
            animate={{ rotate: showInfo ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className="flex-shrink-0 ml-4 p-2 bg-gray-100 rounded-full text-tierra"
          >
            <ChevronDown className="h-6 w-6" />
          </motion.div>
        </button>

        <AnimatePresence initial={false}>
          {showInfo && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <div className="px-8 pb-8 md:px-10 md:pb-10 border-t border-gray-50 pt-6">
                <p className="text-tierra-light/80 text-lg leading-relaxed mb-8 max-w-4xl">
                  {infoActiva.intro}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {infoActiva.items.map((item, idx) => (
                    <div key={idx} className="bg-gray-50 rounded-2xl p-6 border border-gray-100/50 hover:border-mango/30 transition-colors">
                      <div className="h-10 w-10 bg-mango/10 flex items-center justify-center rounded-xl mb-4 text-mango shadow-sm">
                        <item.icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-bold text-tierra mb-2">{item.title}</h3>
                      <p className="text-sm text-tierra-light/70 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Filter */}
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
            categorias={categoriasExplorar}
          />
        </LayoutGroup>
      </motion.div>

      {/* Results */}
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
              No se encontraron destinos para esta categoría.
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
            {filtrados.map((lugar, i) => (
              <LugarCard key={lugar.id} lugar={lugar} index={i} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Count */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-center text-sm text-tierra-light/50"
      >
        Mostrando {filtrados.length} de {lugares.length} destinos
      </motion.p>
    </main>
    </>
  );
}
