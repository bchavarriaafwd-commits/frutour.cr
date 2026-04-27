import { motion } from 'framer-motion';
import { Fruit, MapPin, Calendar } from 'lucide-react';
import CardTour from './CardTour/CardTour';
import './Home.css';

const Home = () => {
  const features = [
    { title: 'Tours Orgánicos', icon: <Fruit size={32} />, desc: 'Visita nuestras fincas y cosecha tu propia fruta directamente del árbol.' },
    { title: 'Ubicaciones', icon: <MapPin size={32} />, desc: 'Encuentra las mejores rutas frutales en todo el territorio nacional.' },
    { title: 'Reservaciones', icon: <Calendar size={32} />, desc: 'Asegura tu lugar para la próxima temporada de cosecha.' },
  ];

  return (
    <div className="home-container">
      <header className="home-header">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="home-title">
            Explora el sabor de nuestra <span className="highlight">tierra</span>
          </h1>
          <p className="home-subtitle">
            Descubre los tours frutales más exclusivos y vive una experiencia orgánica inolvidable en contacto con la naturaleza.
          </p>
        </motion.div>
      </header>

      <section className="features-grid">
        {features.map((item, index) => (
          <CardTour
            key={index}
            title={item.title}
            icon={item.icon}
            desc={item.desc}
            delay={index * 0.2}
          />
        ))}
      </section>
    </div>
  );
};

export default Home;
