import { motion } from "framer-motion";
import { Shield, Building2, Leaf, Award, Handshake, TreePine, Globe } from "lucide-react";

const superestructuraOrotina = [
  {
    icon: Building2,
    titulo: "Municipalidad de Orotina",
    desc: "A través de su Unidad de Gestión Social y Económica, coordina proyectos de embellecimiento urbano y atracción de inversiones.",
  },
  {
    icon: Handshake,
    titulo: "Programa OVOP",
    desc: "Alianza entre la Municipalidad, UNED, MEIC, MAG e INDER para certificar productos locales y experiencias de turismo rural.",
  },
  {
    icon: Award,
    titulo: "Comité Cantonal de Cultura",
    desc: "Encargado de la agenda de eventos que rescatan la identidad local, como la famosa Feria Nacional de las Frutas.",
  },
  {
    icon: Globe,
    titulo: "CITAORO",
    desc: "Cámara de Comercio, Industria, Turismo y Afines de Orotina. Principal ente privado que gestiona proyectos ante el ICT.",
  },
];

const superestructuraSanMateo = [
  {
    icon: Building2,
    titulo: "Municipalidad de San Mateo",
    desc: "Lidera el Consejo Cantonal de Coordinación Institucional (CCC-I), articulando esfuerzos con el INA y universidades.",
  },
  {
    icon: TreePine,
    titulo: "Gestión Ambiental Municipal",
    desc: "Supervisa programas de reforestación y conservación de cuencas que protegen recursos turísticos como el Río Jesús María.",
  },
  {
    icon: Handshake,
    titulo: "INDER",
    desc: "Instituto de Desarrollo Rural. Muy activo financiando infraestructura vial para conectar fincas agroturísticas en Labrador y Magallanes.",
  },
  {
    icon: Globe,
    titulo: "Consejo de Desarrollo Territorial",
    desc: "Planificación a mediano y largo plazo que busca integrar Orotina, San Mateo y Esparza como un solo destino turístico.",
  },
];

const reguladores = [
  { nombre: "ICT", desc: "Políticas nacionales, Declaratoria Turística y Certificado de Sostenibilidad Turística (CST)." },
  { nombre: "MINAE", desc: "Regula el uso de recursos naturales y áreas protegidas de la región." },
  { nombre: "CANAECO", desc: "Cámara Nacional de Ecoturismo, influyente por el perfil de turismo regenerativo de la zona." },
];

export default function InstitucionalSection() {
  return (
    <section id="institucional" className="py-20 px-4 md:px-8 bg-gradient-to-b from-transparent via-gray-50 to-transparent">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-4 py-1.5 text-xs font-bold text-tierra uppercase tracking-widest mb-4">
            <Shield className="h-3.5 w-3.5" />
            Superestructura Turística
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-tierra mb-5">
            Turismo respaldado, experiencia garantizada
          </h2>
        </motion.div>

        {/* Orotina */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h3 className="font-heading text-lg font-bold text-mango mb-5 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-mango" />
            Orotina — Reactivación económica y conectividad
          </h3>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {superestructuraOrotina.map((inst, i) => (
              <motion.div
                key={inst.titulo}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:border-mango/20 hover:shadow-md transition-all"
              >
                <div className="h-10 w-10 bg-mango/10 flex items-center justify-center rounded-xl mb-3 text-mango">
                  <inst.icon className="h-5 w-5" />
                </div>
                <h4 className="font-heading text-sm font-bold text-tierra mb-1.5 leading-tight">{inst.titulo}</h4>
                <p className="text-xs text-tierra-light/70 leading-relaxed">{inst.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* San Mateo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h3 className="font-heading text-lg font-bold text-guayaba mb-5 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-guayaba" />
            San Mateo — Gestión territorial rural y sostenible
          </h3>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {superestructuraSanMateo.map((inst, i) => (
              <motion.div
                key={inst.titulo}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:border-guayaba/20 hover:shadow-md transition-all"
              >
                <div className="h-10 w-10 bg-guayaba/10 flex items-center justify-center rounded-xl mb-3 text-guayaba">
                  <inst.icon className="h-5 w-5" />
                </div>
                <h4 className="font-heading text-sm font-bold text-tierra mb-1.5 leading-tight">{inst.titulo}</h4>
                <p className="text-xs text-tierra-light/70 leading-relaxed">{inst.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Reguladores Nacionales */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="font-heading text-sm font-bold text-tierra-light/60 mb-4 text-center uppercase tracking-widest">
            Entes Reguladores Nacionales
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {reguladores.map((reg, i) => (
              <motion.div
                key={reg.nombre}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-xl px-5 py-4 shadow-sm border border-gray-100 max-w-xs text-center"
              >
                <span className="font-heading text-sm font-bold text-tierra">{reg.nombre}</span>
                <p className="text-xs text-tierra-light/60 mt-1 leading-relaxed">{reg.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Trust badge */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-10 text-center text-sm text-tierra-light/50 italic max-w-2xl mx-auto"
        >
          Cuando visitás Orotina y San Mateo, lo hacés con la tranquilidad de saber que cada
          experiencia está respaldada por las instituciones que cuidan de este paraíso.
        </motion.p>
      </div>
    </section>
  );
}
