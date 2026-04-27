import { motion } from "framer-motion";
import { UtensilsCrossed, Star } from "lucide-react";

const destacados = [
  {
    nombre: "Restaurante Santo de Oro",
    zona: "Poza Blanca, San Mateo",
    desc: "Muy conocido por su ambiente acogedor y su menú variado.",
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&q=80",
    etiqueta: "Acogedor",
  },
  {
    nombre: "Casa Victoria",
    zona: "San Mateo Centro",
    desc: "Ambiente familiar y platillos con un toque casero y tradicional.",
    img: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=600&q=80",
    etiqueta: "Tradicional",
  },
  {
    nombre: "Restaurante Mirador Aeromar",
    zona: "Vista del Valle, San Mateo",
    desc: "Buena comida con una vista panorámica impresionante de la zona.",
    img: "https://images.unsplash.com/photo-1474511320723-9a56873571b7?w=600&q=80",
    etiqueta: "Vista panorámica",
  },
  {
    nombre: "Restaurante Cabernet",
    zona: "San Mateo",
    desc: "Propuesta gastronómica más elaborada, ideal para una cena tranquila.",
    img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=80",
    etiqueta: "Elaborado",
  },
  {
    nombre: "Bar y Restaurante Frenesí",
    zona: "San Mateo Centro",
    desc: "Opción casual perfecta para disfrutar de bocas y bebidas.",
    img: "https://images.unsplash.com/photo-1436018626274-89acd1d6ec9d?w=600&q=80",
    etiqueta: "Casual",
  },
];

export default function GastronomiaSection() {
  return (
    <section id="gastronomia" className="py-20 px-4 md:px-8 bg-gradient-to-b from-transparent via-guanabana/40 to-transparent">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-guayaba/10 px-4 py-1.5 text-xs font-bold text-guayaba uppercase tracking-widest mb-4">
            <UtensilsCrossed className="h-3.5 w-3.5" />
            Guía Gastronómica
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-tierra mb-5">
            Sabores que cuentan historias
          </h2>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {destacados.map((item, i) => (
            <motion.div
              key={item.nombre}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-sm border border-gray-100 hover:shadow-lg transition-all"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <motion.img
                  src={item.img}
                  alt={item.nombre}
                  className="h-full w-full object-cover"
                  loading="lazy"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.6 }}
                />
              </div>
            </motion.div>
          ))}
        </div>


      </div>
    </section>
  );
}
