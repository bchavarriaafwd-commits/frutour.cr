import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  MapPin,
  Cloud,
  Ticket,
  Clock,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  Bed,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { lugares } from "../data/lugares";

function GaleriaFotos({ imagenes, nombre }) {
  const [current, setCurrent] = useState(0);

  return (
    <div className="relative overflow-hidden rounded-2xl">
      <AnimatePresence mode="wait">
        <motion.img
          key={current}
          src={imagenes[current]}
          alt={`${nombre} - foto ${current + 1}`}
          className="aspect-[16/9] w-full object-cover"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        />
      </AnimatePresence>

      {imagenes.length > 1 && (
        <>
          <motion.button
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            onClick={() =>
              setCurrent((p) => (p - 1 + imagenes.length) % imagenes.length)
            }
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white backdrop-blur-sm transition-colors hover:bg-black/60"
            aria-label="Foto anterior"
          >
            <ChevronLeft className="h-5 w-5" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            onClick={() =>
              setCurrent((p) => (p + 1) % imagenes.length)
            }
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white backdrop-blur-sm transition-colors hover:bg-black/60"
            aria-label="Siguiente foto"
          >
            <ChevronRight className="h-5 w-5" />
          </motion.button>

          {/* Thumbnails */}
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
            {imagenes.map((img, i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setCurrent(i)}
                className={`h-12 w-16 overflow-hidden rounded-lg border-2 transition-all ${
                  i === current
                    ? "border-white shadow-lg"
                    : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <img
                  src={img}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </motion.button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function LugarDetalle() {
  const { id } = useParams();
  const lugar = lugares.find((l) => l.id === id);

  if (!lugar) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-heading text-3xl font-bold text-tierra">
          Lugar no encontrado
        </h1>
        <Link
          to="/explorar"
          className="mt-6 inline-flex items-center gap-2 text-mango hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a explorar
        </Link>
      </main>
    );
  }

  const fichaItems = [
    { icon: MapPin, label: "Accesibilidad", value: lugar.ficha.accesibilidad },
    { icon: Cloud, label: "Clima", value: lugar.ficha.clima },
    { icon: Ticket, label: "Entrada", value: lugar.ficha.costoEntrada },
    { icon: Clock, label: "Horario", value: lugar.ficha.horario },
  ];

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 md:px-8 md:py-12">
      {/* Breadcrumb */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Link
          to="/explorar"
          className="mb-6 inline-flex items-center gap-2 text-sm text-tierra-light/60 transition-colors hover:text-mango"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a explorar
        </Link>
      </motion.div>

      {/* Gallery */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <GaleriaFotos imagenes={lugar.imagenes} nombre={lugar.nombre} />
      </motion.div>

      {/* Content */}
      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        {/* Main */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-2"
        >
          <span className="inline-flex items-center gap-1 rounded-full bg-guayaba px-3 py-1 text-xs font-semibold text-white">
            <MapPin className="h-3 w-3" />
            {lugar.zonaNombre}
          </span>
          <h1 className="mt-4 font-heading text-3xl font-bold text-tierra md:text-4xl">
            {lugar.nombre}
          </h1>
          <p className="mt-4 text-tierra-light/80 leading-relaxed">
            {lugar.descripcion}
          </p>

          {/* Tags */}
          <div className="mt-5 flex flex-wrap gap-2">
            {lugar.tags.map((tag, i) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + i * 0.08 }}
                className="rounded-full bg-guanabana px-3 py-1 text-xs font-medium text-tierra-light capitalize"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Sidebar - Ficha Técnica */}
        <motion.aside
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="rounded-2xl bg-white p-6 shadow-lg"
        >
          <h2 className="font-heading text-lg font-bold text-tierra">
            Ficha Técnica
          </h2>
          <div className="mt-4 space-y-4">
            {fichaItems.map(({ icon: Icon, label, value }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="flex items-start gap-3"
              >
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-guayaba/10 text-guayaba"
                >
                  <Icon className="h-5 w-5" />
                </motion.div>
                <div>
                  <p className="text-xs font-medium text-tierra-light/50 uppercase tracking-wide">
                    {label}
                  </p>
                  <p className="text-sm font-medium text-tierra">{value}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.aside>
      </div>

      {/* Cross-sell */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-12 rounded-2xl bg-guayaba-light p-8 md:flex md:items-center md:justify-between"
      >
        <div>
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            >
              <Bed className="h-6 w-6 text-guayaba" />
            </motion.div>
            <h3 className="font-heading text-xl font-bold text-tierra">
              ¿Querés quedarte cerca?
            </h3>
          </div>
          <p className="mt-2 text-tierra-light/70">
            Descubrí hospedajes en{" "}
            <span className="font-semibold text-tierra">
              {lugar.zonaNombre}
            </span>{" "}
            para completar tu aventura.
          </p>
        </div>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Link
            to={`/booking?zona=${lugar.zonaId}`}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-guayaba px-6 py-3 text-sm font-semibold text-white shadow transition-all hover:bg-green-700 hover:gap-3 hover:shadow-lg md:mt-0"
          >
            Ver hospedajes →
          </Link>
        </motion.div>
      </motion.div>
    </main>
  );
}
