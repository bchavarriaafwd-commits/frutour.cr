import { motion } from "framer-motion";
import { Compass, MapPin } from "lucide-react";

const destacados = [
  {
    nombre: "Río Jesús María",
    zona: "Jesús María, San Mateo",
    desc: "Pozas de agua cristalina ideales para la época seca.",
    img: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=600&q=80",
  },
  {
    nombre: "Buen Camino Bike Park",
    zona: "San Mateo",
    desc: "Senderos especializados para ciclismo de montaña.",
    img: "https://images.unsplash.com/photo-1544181093-c712fbca8088?w=600&q=80",
  },
  {
    nombre: "Finca El Relax",
    zona: "Jesús María, San Mateo",
    desc: "Turismo rural, río y áreas de picnic en plena naturaleza.",
    img: "https://images.unsplash.com/photo-1555529902-5e925f4ab36a?w=600&q=80",
  },
  {
    nombre: "La Ecovilla",
    zona: "San Mateo",
    desc: "Proyecto de vida sostenible y regenerativa de renombre mundial.",
    img: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=600&q=80",
  },
  {
    nombre: "Villa Fantasía",
    zona: "El Mastate, Orotina",
    desc: "Piscinas, toboganes y diversión familiar.",
    img: "https://images.unsplash.com/photo-1576014131795-d44019188d39?w=600&q=80",
  },
  {
    nombre: "Granja Machuca",
    zona: "San Mateo",
    desc: "Paseos a través de la granja conociendo distintas especies.",
    img: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=600&q=80",
  },
];

export default function AtractivosSection() {
  return (
    <section id="atractivos" className="py-20 px-4 md:px-8 bg-gradient-to-b from-transparent via-guanabana/30 to-transparent">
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
            <Compass className="h-3.5 w-3.5" />
            Catálogo de Atractivos
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-tierra mb-5">
            Descubrí lo que te espera
          </h2>
        </motion.div>

        {/* Bento-style Grid */}
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-3">
          {destacados.map((item, i) => (
            <motion.div
              key={item.nombre}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`group relative overflow-hidden rounded-2xl shadow-sm hover:shadow-lg transition-all ${
                i === 0 ? "col-span-2 lg:col-span-1 lg:row-span-2 aspect-square lg:aspect-auto" : "aspect-video"
              }`}
            >
              <motion.img
                src={item.img}
                alt={item.nombre}
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
                whileHover={{ scale: 1.06 }}
                transition={{ duration: 0.6 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
