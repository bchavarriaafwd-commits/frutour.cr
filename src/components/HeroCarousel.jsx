import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import UTNLogo from "../assets/images/UTN.jpg";

const slides = [
  {
    imagen:
      "https://s0.wklcdn.com/image_420/12628922/188227445/116520261Master.jpg",
    titulo: "San Mateo: Naturaleza Pura",
    subtitulo: "Cascadas, pozas y bosque tropical a una hora de San José",
    cta: "Explorar Destinos",
    link: "/explorar?zona=san-mateo",
  },
  {
    imagen:
      "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=1400&q=80",
    titulo: "Orotina: Capital de las Frutas",
    subtitulo: "Sabores, cultura y experiencias auténticas del Pacífico Central",
    cta: "Ver Experiencias",
    link: "/explorar?zona=orotina",
  },
  {
    imagen:
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1400&q=80",
    titulo: "Tu descanso ideal",
    subtitulo: "Quintas, cabinas y villas rodeadas de naturaleza tropical",
    cta: "Ver Hospedajes",
    link: "/booking",
  },
];

const bgVariants = {
  enter: { opacity: 0, scale: 1.1 },
  center: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 1.05 },
};

const textVariants = {
  enter: { opacity: 0, y: 30 },
  center: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isModalOpen]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [current]);

  function handleNext() {
    setCurrent((prev) => (prev + 1) % slides.length);
  }

  function handlePrev() {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }

  const slide = slides[current];

  return (
    <section id="hero-carousel" className="relative h-screen w-full overflow-hidden bg-black">
      {/* Top Exhibition Header (Balance) */}
      <div className="absolute top-0 left-0 right-0 z-40 flex items-center justify-between px-8 py-8 md:px-12">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-heading text-xl font-black tracking-tighter text-white uppercase italic"
        >
          Frutour<span className="text-mango">.</span>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all z-50 cursor-pointer"
        >
          <span className="hidden md:inline">Info Proyecto</span>
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-mango text-white">
            i
          </div>
        </motion.button>
      </div>

      {/* Background Image / Current Selected */}
      <AnimatePresence>
        <motion.div
          key={current}
          variants={bgVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${slide.imagen})` }}
        />
      </AnimatePresence>

      {/* Aesthetic Overlay */}
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60" />

      {/* Dynamic Content and CTA Button */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center pointer-events-none"
          >
            <motion.h1
              className="font-heading text-4xl font-bold leading-tight md:text-6xl lg:text-7xl uppercase tracking-normal drop-shadow-xl max-w-4xl"
            >
              {slide.titulo}
            </motion.h1>

            <motion.p
              className="mt-4 max-w-xl text-sm text-white/80 md:text-lg font-light tracking-wide"
            >
              {slide.subtitulo}
            </motion.p>

            <motion.div className="pointer-events-auto">
              <Link
                to={slide.link}
                className="group mt-8 inline-flex items-center gap-3 rounded-full bg-mango px-8 py-3 text-sm font-bold uppercase tracking-widest text-white shadow-lg transition-all hover:bg-mango-dark hover:-translate-y-1"
              >
                {slide.cta}
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Side Navigation Arrows (Enhanced Visibility) */}
      <div className="absolute inset-x-0 top-1/2 z-30 flex -translate-y-1/2 justify-between px-4 md:px-8 pointer-events-none">
        <button
          onClick={handlePrev}
          className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-white/70 hover:text-white transition-all hover:scale-110 hover:bg-white/10"
          aria-label="Anterior"
        >
          <ChevronLeft className="h-8 w-8" />
        </button>
        <button
          onClick={handleNext}
          className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-white/70 hover:text-white transition-all hover:scale-110 hover:bg-white/10"
          aria-label="Siguiente"
        >
          <ChevronRight className="h-8 w-8" />
        </button>
      </div>

      {/* Minimalist Progress Indicators (Bottom Center) */}
      <div className="absolute bottom-10 left-1/2 z-30 -translate-x-1/2 flex gap-3 px-6 py-3 rounded-full bg-black/10 backdrop-blur-sm border border-white/5">
        {slides.map((_, i) => (
          <div
            key={i}
            onClick={() => setCurrent(i)}
            className="relative h-[2px] w-8 cursor-pointer rounded-full bg-white/10 overflow-hidden"
          >
            {i === current && (
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 5, ease: "linear" }}
                className="absolute inset-0 bg-mango"
                key={current}
              />
            )}
          </div>
        ))}
      </div>

      {/* Info Proyecto Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute right-4 top-4 md:right-6 md:top-6 z-10 rounded-full bg-gray-100 p-2 text-gray-500 hover:bg-gray-200 hover:text-tierra transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Modal Content */}
              <div className="flex-1 overflow-y-auto px-6 py-8 md:px-10 md:py-10 mt-4 md:mt-0">
                {/* Header & Explanation */}
                <div className="mb-10 md:pr-12 text-center md:text-left">
                  <h3 className="font-heading text-3xl md:text-4xl font-bold text-tierra mb-3">
                    Acerca del Proyecto
                  </h3>
                  <div className="inline-flex items-center gap-2 rounded-full bg-mango/15 border border-mango/20 px-4 py-1.5 text-sm font-bold text-mango mb-6 shadow-sm">
                    Dirigido por Prof. Marvin Campos Montoya
                  </div>
                  
                  <div className="border-l-4 border-mango pl-4 text-left">
                    <p className="text-tierra-light text-base md:text-lg leading-relaxed">
                      <strong className="text-tierra font-bold">Frutour.cr</strong> es una iniciativa de diseño y desarrollo enfocada en potenciar el turismo sostenible y la reactivación económica mediante la integración territorial de los cantones de Orotina y San Mateo.
                    </p>
                  </div>
                </div>

                <h4 className="font-heading text-sm font-bold text-tierra uppercase tracking-widest mb-4">
                  El Equipo
                </h4>
                
                {/* Team Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {/* Participante 1 */}
                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-guayaba text-xl font-bold text-white shadow-md mb-2">
                      A
                    </div>
                    <span className="text-sm font-bold text-tierra leading-tight">Aleisha Jiménez</span>
                    <span className="text-[10px] uppercase tracking-wider text-guayaba mt-1">Investigación</span>
                  </div>

                  {/* Participante 2 */}
                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-guayaba text-xl font-bold text-white shadow-md mb-2">
                      Á
                    </div>
                    <span className="text-sm font-bold text-tierra leading-tight">Álvaro Marín</span>
                    <span className="text-[10px] uppercase tracking-wider text-guayaba mt-1">Investigación</span>
                  </div>

                  {/* Participante 3 */}
                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-tierra text-xl font-bold text-white shadow-md mb-2">
                      M
                    </div>
                    <span className="text-sm font-bold text-tierra leading-tight">Moisés Porras</span>
                    <span className="text-[10px] uppercase tracking-wider text-tierra-light mt-1">Coordinación</span>
                  </div>
                </div>

                {/* Colaboradores */}
                <div className="mt-6 border-t border-gray-100 pt-6">
                  <h4 className="font-heading text-sm font-bold text-tierra uppercase tracking-widest mb-4">
                    Colaboradores
                  </h4>
                  <div className="flex items-center gap-4 bg-gray-50 rounded-xl p-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-mango text-lg font-bold text-white shadow-sm">
                      B
                    </div>
                    <div>
                      <span className="block text-sm font-bold text-tierra">Brandon Chavarría Arias</span>
                      <span className="block text-[10px] uppercase tracking-wider text-mango mt-0.5">Desarrollo Web & UI</span>
                    </div>
                  </div>
                </div>



                {/* Footer del Modal */}
                <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between">
                  <div className="text-xs text-gray-400">
                    Desarrollado en 2026.
                  </div>
                  <div className="flex gap-2">
                    <img src={UTNLogo} alt="Universidad Técnica Nacional" className="h-16 w-auto object-contain" />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
