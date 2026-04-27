import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-tierra text-white/70 py-12 px-4 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 mb-10">
          {/* Brand */}
          <div>
            <span className="font-heading text-xl font-black text-white uppercase italic">
              Frutour<span className="text-mango">.</span>
            </span>
            <p className="mt-3 text-sm leading-relaxed">
              Tu guía turística digital para explorar lo mejor de Orotina y San Mateo en el Pacífico Central de Costa Rica.
            </p>
          </div>

          {/* Explorar */}
          <div>
            <h4 className="font-heading text-sm font-bold text-white mb-3 uppercase tracking-wider">Explorar</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/explorar?zona=orotina" className="hover:text-mango transition-colors">Orotina</Link></li>
              <li><Link to="/explorar?zona=san-mateo" className="hover:text-mango transition-colors">San Mateo</Link></li>
              <li><Link to="/booking" className="hover:text-mango transition-colors">Hospedajes</Link></li>
            </ul>
          </div>

          {/* Categorías */}
          <div>
            <h4 className="font-heading text-sm font-bold text-white mb-3 uppercase tracking-wider">Categorías</h4>
            <ul className="space-y-2 text-sm">
              <li><span className="cursor-default">Naturaleza & Aventura</span></li>
              <li><span className="cursor-default">Gastronomía</span></li>
              <li><span className="cursor-default">Cultura & Historia</span></li>
              <li><span className="cursor-default">Agroturismo</span></li>
            </ul>
          </div>

          {/* Institucional */}
          <div>
            <h4 className="font-heading text-sm font-bold text-white mb-3 uppercase tracking-wider">Respaldo</h4>
            <ul className="space-y-2 text-sm">
              <li><span className="cursor-default">ICT Costa Rica</span></li>
              <li><span className="cursor-default">MINAE</span></li>
              <li><span className="cursor-default">Municipalidad de Orotina</span></li>
              <li><span className="cursor-default">Municipalidad de San Mateo</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Frutour.cr — Proyecto académico de turismo regional.
          </p>
          <p className="text-xs text-white/40">
            Orotina & San Mateo, Pacífico Central, Costa Rica 🇨🇷
          </p>
        </div>
      </div>
    </footer>
  );
}
