export const hospedajes = [
  // ══════════════════════════════════════════════
  //  SAN MATEO
  // ══════════════════════════════════════════════
  {
    id: "buen-camino-hotel",
    nombre: "Buen Camino Hotel",
    zonaId: "san-mateo",
    zonaNombre: "San Mateo",
    descripcion:
      "Ubicado dentro del Bike Park, ofrece habitaciones modernas y una experiencia muy enfocada en el bienestar y el deporte.",
    imagenes: [
      "https://images.unsplash.com/photo-1595877244574-e90ce41ce089?w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
    ],
    precioPorNoche: 65000,
    moneda: "CRC",
    amenidades: { piscina: true, wifi: true, ac: true, mascotas: true, cocina: false, parqueo: true },
    capacidad: 3,
    contacto: "https://wa.me/50600000004",
    tags: ["hotel", "deporte"],
  },
  {
    id: "hotel-sirius",
    nombre: "Hotel Sirius",
    zonaId: "san-mateo-centro",
    zonaNombre: "San Mateo",
    descripcion:
      "Un hotel con buenas referencias que destaca por sus excelentes reseñas en limpieza y servicio. Ofrece habitaciones bien equipadas y servicios completos para quienes buscan comodidad y facilidad de acceso.",
    imagenes: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    ],
    precioPorNoche: 75000,
    moneda: "CRC",
    amenidades: { piscina: true, wifi: true, ac: true, mascotas: false, cocina: false, parqueo: true },
    capacidad: 2,
    contacto: "https://wa.me/50600000005",
    tags: ["hotel", "confort"],
  },
  {
    id: "poza-blanca-lodge",
    nombre: "Poza Blanca Lodge",
    zonaId: "san-mateo",
    zonaNombre: "San Mateo",
    descripcion:
      "Ofrece un ambiente más tipo cabaña/lodge, muy integrado con el entorno natural de San Mateo.",
    imagenes: [
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&q=80",
      "https://images.unsplash.com/photo-1595877244574-e90ce41ce089?w=800&q=80",
    ],
    precioPorNoche: 85000,
    moneda: "CRC",
    amenidades: { piscina: true, wifi: true, ac: false, mascotas: false, cocina: false, parqueo: true },
    capacidad: 2,
    contacto: "https://wa.me/50600000002",
    tags: ["lodge", "naturaleza"],
  },
  {
    id: "finca-chilanga",
    nombre: "Finca Chilanga",
    zonaId: "san-mateo",
    zonaNombre: "San Mateo",
    descripcion:
      "Una propiedad muy valorada que suele aparecer en plataformas de alquiler vacacional. Es ideal para grupos o familias que buscan privacidad, piscina y vistas espectaculares.",
    imagenes: [
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
    ],
    precioPorNoche: 180000,
    moneda: "CRC",
    amenidades: { piscina: true, wifi: true, ac: true, mascotas: true, cocina: true, parqueo: true },
    capacidad: 10,
    contacto: "https://airbnb.com/fincachilanga",
    tags: ["villa", "lujo", "grupos"],
  },
  {
    id: "casa-nirvana",
    nombre: "Casa vacacional Nirvana",
    zonaId: "san-mateo",
    zonaNombre: "San Mateo",
    descripcion:
      "Situado en el cantón de San Mateo, plataforma ideales para grupos grandes o familiares.",
    imagenes: [
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
      "https://images.unsplash.com/photo-1499955085172-a104c9463ece?w=800&q=80",
    ],
    precioPorNoche: 95000,
    moneda: "CRC",
    amenidades: { piscina: true, wifi: true, ac: true, mascotas: false, cocina: true, parqueo: true },
    capacidad: 8,
    contacto: "https://wa.me/50600000011",
    tags: ["villa", "grupos"],
  },

  // ══════════════════════════════════════════════
  //  OROTINA
  // ══════════════════════════════════════════════
  {
    id: "hotel-iguana-verde",
    nombre: "Hotel Boutique la iguana verde",
    zonaId: "orotina-centro",
    zonaNombre: "Orotina",
    descripcion:
      "Ubicado muy cerca del parque central de Orotina, es una opción muy conocida. Brinda un ambiente cómodo con piscina y excelente atención.",
    imagenes: [
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&q=80",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
    ],
    precioPorNoche: 55000,
    moneda: "CRC",
    amenidades: { piscina: true, wifi: true, ac: true, mascotas: false, cocina: false, parqueo: true },
    capacidad: 4,
    contacto: "https://wa.me/50600000001",
    tags: ["hotel", "boutique"],
  },
  {
    id: "hotel-villas-las-palmas",
    nombre: "Hotel Villas las Palmas",
    zonaId: "orotina",
    zonaNombre: "Orotina",
    descripcion:
      "Ubicado en Orotina, un hotel que ofrece un excelente servicio y confortables habitaciones.",
    imagenes: [
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
    ],
    precioPorNoche: 60000,
    moneda: "CRC",
    amenidades: { piscina: true, wifi: true, ac: true, mascotas: false, cocina: false, parqueo: true },
    capacidad: 6,
    contacto: "https://wa.me/50600000010",
    tags: ["hotel"],
  },
];
