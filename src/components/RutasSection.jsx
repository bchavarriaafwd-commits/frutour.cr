import { motion } from "framer-motion";
import { Route, MapPin } from "lucide-react";

const rutas = [
  { numero: "27", nombre: "Autopista José María Castro Madriz", tipo: "San José – Caldera" },
  { numero: "3", nombre: "Carretera del Aguacate", tipo: "Valle Central" },
  { numero: "34", nombre: "Costanera Sur", tipo: "Hacia Jacó y litoral" },
  { numero: "137", nombre: "Ruta Nacional 137", tipo: "Conexión regional" },
  { numero: "757", nombre: "Ruta Nacional 757", tipo: "Acceso local" },
  { numero: "131", nombre: "Ruta Nacional 131", tipo: "Conexión cantonal" },
  { numero: "622", nombre: "Ruta Nacional 622", tipo: "Acceso rural" },
  { numero: "713", nombre: "Ruta Nacional 713", tipo: "Conexión secundaria" },
];

export default function RutasSection() {
  return (
    <section id="conectividad" className="py-20 px-4 md:px-8">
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
            <Route className="h-3.5 w-3.5" />
            Conectividad
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-tierra mb-5">
            Puerta de Entrada al Pacífico
          </h2>
        </motion.div>

        {/* Route Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          {rutas.map((ruta, i) => (
            <motion.div
              key={ruta.numero}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              whileHover={{ y: -4, scale: 1.03 }}
              className="relative bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:border-mango/30 hover:shadow-md transition-all cursor-default group"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-mango/10 text-mango font-heading font-bold text-sm group-hover:bg-mango group-hover:text-white transition-colors">
                  {ruta.numero}
                </div>
                <MapPin className="h-3.5 w-3.5 text-tierra-light/40" />
              </div>
              <p className="text-sm font-semibold text-tierra leading-tight">{ruta.nombre}</p>
              <p className="text-xs text-tierra-light/50 mt-1">{ruta.tipo}</p>
            </motion.div>
          ))}
        </div>


      </div>
    </section>
  );
}
