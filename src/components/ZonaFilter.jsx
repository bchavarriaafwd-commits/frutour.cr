import { motion, AnimatePresence } from "framer-motion";

const cantones = [
  { id: "orotina", label: "Orotina" },
  { id: "san-mateo", label: "San Mateo" },
];

export default function ZonaFilter({
  cantonActivo,
  onCantonChange,
  categoriaActiva,
  onCategoriaChange,
  categorias,
}) {
  return (
    <div className="flex flex-col gap-5">
      {/* Primary Filters (Cantones) */}
      <div className="flex flex-wrap gap-3">
        {cantones.map((canton) => {
          const isActive = cantonActivo === canton.id;
          return (
            <motion.button
              key={canton.id}
              onClick={() => onCantonChange(canton.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`relative rounded-full px-6 py-2.5 text-sm font-bold tracking-wide transition-colors duration-200 shadow-sm ${
                isActive
                  ? "text-white"
                  : "border-2 border-gray-100 bg-white text-tierra-light hover:border-mango/50 hover:text-mango"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="primaryActiveBg"
                  className="absolute inset-0 rounded-full bg-mango shadow-md shadow-mango/40"
                  transition={{ type: "spring", stiffness: 450, damping: 25 }}
                />
              )}
              <span className="relative z-10">{canton.label}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Secondary Filters (Categorías Universales) */}
      <AnimatePresence mode="wait">
        <motion.div
          key="categorias-row"
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap gap-2 pt-3 border-t border-gray-100/80"
        >
          {categorias.map((cat) => {
            const isActive = categoriaActiva === cat.id;
            return (
              <motion.button
                key={cat.id}
                onClick={() => onCategoriaChange(cat.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-mango-dark text-white shadow-sm"
                    : "bg-gray-50 text-gray-500 hover:bg-gray-100/80 hover:text-gray-700"
                }`}
              >
                {cat.label}
              </motion.button>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
