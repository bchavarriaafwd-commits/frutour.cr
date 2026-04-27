import { Link } from "react-router-dom";
import {
  MapPin,
  Waves,
  Wifi,
  Wind,
  PawPrint,
  CookingPot,
  Car,
  Users,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";

const amenidadIconos = {
  piscina: { icon: Waves, label: "Piscina" },
  wifi: { icon: Wifi, label: "WiFi" },
  ac: { icon: Wind, label: "A/C" },
  mascotas: { icon: PawPrint, label: "Mascotas" },
  cocina: { icon: CookingPot, label: "Cocina" },
  parqueo: { icon: Car, label: "Parqueo" },
};

function formatPrecio(precio) {
  return precio.toLocaleString("es-CR");
}

export default function HospedajeCard({ hospedaje, index = 0 }) {
  const amenidadesActivas = Object.entries(hospedaje.amenidades)
    .filter(([, val]) => val)
    .map(([key]) => amenidadIconos[key])
    .filter(Boolean);

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      whileHover={{ y: -6 }}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-md transition-shadow duration-300 hover:shadow-xl"
    >
      {/* Image */}
      <div className="relative aspect-video overflow-hidden">
        <motion.img
          src={hospedaje.imagenes[0]}
          alt={hospedaje.nombre}
          className="h-full w-full object-cover"
          loading="lazy"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-guayaba px-3 py-1 text-xs font-semibold text-white shadow"
        >
          <MapPin className="h-3 w-3" />
          {hospedaje.zonaNombre}
        </motion.span>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="absolute bottom-3 right-3 rounded-xl bg-black/70 px-3 py-1.5 backdrop-blur-sm"
        >
          <span className="text-sm font-bold text-white">
            ₡{formatPrecio(hospedaje.precioPorNoche)}
          </span>
          <span className="text-xs text-white/70"> /noche</span>
        </motion.div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-lg font-bold text-tierra leading-snug">
          {hospedaje.nombre}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-tierra-light/80 leading-relaxed">
          {hospedaje.descripcion}
        </p>

        {/* Capacidad */}
        <div className="mt-3 inline-flex items-center gap-1.5 text-sm text-tierra-light">
          <Users className="h-4 w-4 text-guayaba" />
          Hasta {hospedaje.capacidad} personas
        </div>

        {/* Amenidades */}
        <div className="mt-3 flex flex-wrap gap-3">
          {amenidadesActivas.map(({ icon: Icon, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.06 }}
              className="flex items-center gap-1 text-xs text-tierra-light"
              title={label}
            >
              <Icon className="h-4 w-4 text-mango" />
              <span>{label}</span>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          whileHover={{ x: 4 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="mt-4 self-start"
        >
          <Link
            to={`/hospedaje/${hospedaje.id}`}
            className="inline-flex items-center gap-2 rounded-full bg-mango px-5 py-2 text-sm font-semibold text-white transition-all hover:bg-mango-dark hover:gap-3"
          >
            Ver hospedaje
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </motion.article>
  );
}
