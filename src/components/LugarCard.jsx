import { Link } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function LugarCard({ lugar, index = 0 }) {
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
          src={lugar.imagenes[0]}
          alt={lugar.nombre}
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
          {lugar.zonaNombre}
        </motion.span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-lg font-bold text-tierra leading-snug">
          {lugar.nombre}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-tierra-light/80 leading-relaxed">
          {lugar.descripcion}
        </p>

        {/* Tags */}
        <div className="mt-3 flex flex-wrap gap-2">
          {lugar.tags.map((tag, i) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.05 }}
              className="rounded-full bg-guanabana px-2.5 py-0.5 text-xs font-medium text-tierra-light capitalize"
            >
              {tag}
            </motion.span>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          whileHover={{ x: 4 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="mt-4 self-start"
        >
          <Link
            to={`/lugar/${lugar.id}`}
            className="inline-flex items-center gap-2 rounded-full bg-mango px-5 py-2 text-sm font-semibold text-white transition-all hover:bg-mango-dark hover:gap-3"
          >
            Ver detalle
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </motion.article>
  );
}
