import { motion } from "framer-motion";
import { Bed, Users } from "lucide-react";

const destacados = [
  {
    nombre: "Buen Camino Hotel",
    enfoque: "Deporte & Bienestar",
    zona: "San Mateo",
    precio: "₡65.000",
    desc: "Ubicado dentro del Bike Park, ofrece habitaciones modernas y una experiencia muy enfocada en el bienestar y el deporte.",
    img: "https://images.unsplash.com/photo-1595877244574-e90ce41ce089?w=600&q=80",
    amenidades: ["Piscina", "Wi-Fi", "A/C", "Pet-friendly"],
    capacidad: 3,
  },
  {
    nombre: "Hotel Sirius",
    enfoque: "Confort",
    zona: "San Mateo",
    precio: "₡75.000",
    desc: "Un hotel con buenas referencias que ofrece servicios completos para quienes buscan comodidad y facilidad de acceso.",
    img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80",
    amenidades: ["Piscina", "Wi-Fi", "A/C"],
    capacidad: 2,
  },
  {
    nombre: "Finca Chilanga",
    enfoque: "Lujo / Grupos",
    zona: "San Mateo",
    precio: "₡180.000",
    desc: "Propiedad muy valorada ideal para grupos o familias que buscan privacidad, piscina y vistas espectaculares.",
    img: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=600&q=80",
    amenidades: ["Piscina", "Wi-Fi", "A/C", "Cocina"],
    capacidad: 10,
  },
];

export default function AlojamientoSection() {
  return (
    <section id="alojamiento" className="py-20 px-4 md:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-mango/10 px-4 py-1.5 text-xs font-bold text-mango uppercase tracking-widest mb-4">
            <Bed className="h-3.5 w-3.5" />
            Guía de Alojamiento
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-tierra mb-5">
            Donde cada noche es un descanso perfecto
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {destacados.map((item, i) => (
            <motion.div
              key={item.nombre}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              whileHover={{ y: -6 }}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm border border-gray-100 hover:shadow-lg transition-all"
            >
              {/* Image */}
              <div className="relative aspect-video overflow-hidden">
                <motion.img
                  src={item.img}
                  alt={item.nombre}
                  className="h-full w-full object-cover"
                  loading="lazy"
                  whileHover={{ scale: 1.06 }}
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
