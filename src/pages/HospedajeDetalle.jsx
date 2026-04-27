import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  MapPin,
  Waves,
  Wifi,
  Wind,
  PawPrint,
  CookingPot,
  Car,
  Users,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  MessageCircle,
  Compass,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { hospedajes } from "../data/hospedajes";

const amenidadIconos = {
  piscina: { icon: Waves, label: "Piscina" },
  wifi: { icon: Wifi, label: "WiFi" },
  ac: { icon: Wind, label: "Aire Acondicionado" },
  mascotas: { icon: PawPrint, label: "Acepta mascotas" },
  cocina: { icon: CookingPot, label: "Cocina equipada" },
  parqueo: { icon: Car, label: "Parqueo" },
};

function formatPrecio(precio) {
  return precio.toLocaleString("es-CR");
}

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

export default function HospedajeDetalle() {
  const { id } = useParams();
  const hospedaje = hospedajes.find((h) => h.id === id);

  if (!hospedaje) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-heading text-3xl font-bold text-tierra">
          Hospedaje no encontrado
        </h1>
        <Link
          to="/booking"
          className="mt-6 inline-flex items-center gap-2 text-mango hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a hospedajes
        </Link>
      </main>
    );
  }

  const todasAmenidades = Object.entries(hospedaje.amenidades).map(
    ([key, val]) => ({
      ...amenidadIconos[key],
      activa: val,
    })
  );

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 md:px-8 md:py-12">
      {/* Breadcrumb */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Link
          to="/booking"
          className="mb-6 inline-flex items-center gap-2 text-sm text-tierra-light/60 transition-colors hover:text-mango"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a hospedajes
        </Link>
      </motion.div>

      {/* Gallery */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <GaleriaFotos imagenes={hospedaje.imagenes} nombre={hospedaje.nombre} />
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
            {hospedaje.zonaNombre}
          </span>
          <h1 className="mt-4 font-heading text-3xl font-bold text-tierra md:text-4xl">
            {hospedaje.nombre}
          </h1>
          <p className="mt-4 text-tierra-light/80 leading-relaxed">
            {hospedaje.descripcion}
          </p>

          {/* Amenidades grid */}
          <h2 className="mt-8 font-heading text-xl font-bold text-tierra">
            Amenidades
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {todasAmenidades.map(({ icon: Icon, label, activa }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.08 }}
                whileHover={activa ? { scale: 1.05, y: -2 } : {}}
                className={`flex items-center gap-3 rounded-xl p-3 transition-colors ${
                  activa
                    ? "bg-guayaba-light text-guayaba cursor-default"
                    : "bg-gray-100 text-gray-400 line-through"
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span className="text-sm font-medium">{label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Sidebar - Booking */}
        <motion.aside
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="rounded-2xl bg-white p-6 shadow-lg"
        >
          <div className="text-center">
            <p className="text-sm text-tierra-light/50">Desde</p>
            <motion.p
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
              className="font-heading text-3xl font-bold text-mango"
            >
              ₡{formatPrecio(hospedaje.precioPorNoche)}
            </motion.p>
            <p className="text-sm text-tierra-light/50">por noche</p>
          </div>

          <div className="my-6 border-t border-gray-100" />

          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-tierra-light/60">Capacidad</span>
              <span className="flex items-center gap-1 font-medium text-tierra">
                <Users className="h-4 w-4" />
                Hasta {hospedaje.capacidad} personas
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-tierra-light/60">Zona</span>
              <span className="font-medium text-tierra">
                {hospedaje.zonaNombre}
              </span>
            </div>
          </div>

          <div className="my-6 border-t border-gray-100" />

          <motion.a
            href={hospedaje.contacto}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-guayaba px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:bg-green-700 hover:shadow-xl"
          >
            <MessageCircle className="h-5 w-5" />
            Reservar por WhatsApp
          </motion.a>

          <p className="mt-3 text-center text-xs text-tierra-light/40">
            Contacto directo con el propietario
          </p>
        </motion.aside>
      </div>

      {/* Cross-sell */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-12 rounded-2xl bg-mango/10 p-8 md:flex md:items-center md:justify-between"
      >
        <div>
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ rotate: [0, 10, -10, 5, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            >
              <Compass className="h-6 w-6 text-mango" />
            </motion.div>
            <h3 className="font-heading text-xl font-bold text-tierra">
              No te perdás esto cerca
            </h3>
          </div>
          <p className="mt-2 text-tierra-light/70">
            Explorá las atracciones turísticas de{" "}
            <span className="font-semibold text-tierra">
              {hospedaje.zonaNombre}
            </span>
            .
          </p>
        </div>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Link
            to={`/explorar?zona=${hospedaje.zonaId}`}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-mango px-6 py-3 text-sm font-semibold text-white shadow transition-all hover:bg-mango-dark hover:gap-3 hover:shadow-lg md:mt-0"
          >
            Ver atracciones →
          </Link>
        </motion.div>
      </motion.div>
    </main>
  );
}
