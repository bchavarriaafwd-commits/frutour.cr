import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import './CardTour.css';

const CardTour = ({ title, icon, desc, delay }) => {
  return (
    <motion.div
      className="card-tour"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{ scale: 1.05 }}
    >
      <div className="card-icon">
        {icon}
      </div>
      <h3 className="card-title">{title}</h3>
      <p className="card-desc">{desc}</p>
      <a href="#" className="card-link">
        Ver más <ArrowRight size={18} />
      </a>
    </motion.div>
  );
};

export default CardTour;
