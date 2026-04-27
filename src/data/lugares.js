export const lugares = [
  // ══════════════════════════════════════════════
  //  SAN MATEO — NATURALEZA Y AVENTURA
  // ══════════════════════════════════════════════
  {
    id: "rio-jesus-maria",
    nombre: "Río Jesús María",
    zonaId: "san-mateo-jesus-maria",
    zonaNombre: "Jesús María, San Mateo",
    descripcion:
      "Es uno de los atractivos naturales más populares de la zona, especialmente durante la época seca. Es ideal para disfrutar de sus pozas de agua cristalina y el entorno natural.",
    imagenes: [
      "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800&q=80",
      "https://images.unsplash.com/photo-1504870712424-d2e9d3ad1744?w=800&q=80",
    ],
    ficha: { accesibilidad: "Alta (Fácil acceso)", clima: "Caluroso / Húmedo", costoEntrada: "Gratuito", horario: "Todo el día" },
    tags: ["naturaleza", "ríos"],
  },
  {
    id: "buen-camino-bike-park",
    nombre: "Buen Camino Bike Park",
    zonaId: "san-mateo",
    zonaNombre: "San Mateo",
    descripcion:
      "Si te gusta el ciclismo de montaña o la aventura, este parque cuenta con senderos especializados y un ambiente muy activo para el deporte al aire libre.",
    imagenes: [
      "https://images.unsplash.com/photo-1544181093-c712fbca8088?w=800&q=80",
      "https://images.unsplash.com/photo-1576014131795-d44019188d39?w=800&q=80",
    ],
    ficha: { accesibilidad: "Especializada (Deportistas)", clima: "Caluroso", costoEntrada: "Consultar tarifa", horario: "Fines de semana" },
    tags: ["aventura", "ciclismo"],
  },
  {
    id: "finca-el-relax",
    nombre: "Finca El Relax",
    zonaId: "san-mateo-jesus-maria",
    zonaNombre: "Jesús María, San Mateo",
    descripcion:
      "Un destino de turismo rural que permite disfrutar del río, áreas de picnic y un ambiente familiar rodeado de naturaleza.",
    imagenes: [
      "https://images.unsplash.com/photo-1555529902-5e925f4ab36a?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    ],
    ficha: { accesibilidad: "Alta (Familiar)", clima: "Cálido", costoEntrada: "Desde ₡3.000", horario: "9:00 am - 5:00 pm" },
    tags: ["familia", "naturaleza", "recreación"],
  },
  {
    id: "la-ecovilla",
    nombre: "La Ecovilla",
    zonaId: "san-mateo",
    zonaNombre: "San Mateo",
    descripcion:
      "Un proyecto de vida sostenible y regenerativa de renombre mundial. Aunque es una comunidad residencial, suelen ofrecer tours o actividades relacionadas con la sostenibilidad y la agricultura orgánica.",
    imagenes: [
      "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=800&q=80",
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80",
    ],
    ficha: { accesibilidad: "Bajo reserva previa", clima: "Cálido Húmedo", costoEntrada: "Tour Guiado", horario: "Citas previas" },
    tags: ["cultura", "eco-turismo", "bienestar"],
  },
  {
    id: "pista-la-torre",
    nombre: "Pista la Torre",
    zonaId: "san-mateo",
    zonaNombre: "San Mateo",
    descripcion:
      "Pista de motocross donde se realizan todo tipo de competiciones y torneos de nivel nacional.",
    imagenes: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80",
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800&q=80",
    ],
    ficha: { accesibilidad: "Carretera pavimentada", clima: "Caluroso", costoEntrada: "Consultar evento", horario: "Fines de semana" },
    tags: ["aventura", "recreación"],
  },
  {
    id: "granja-machuca",
    nombre: "Granja Machuca",
    zonaId: "san-mateo",
    zonaNombre: "San Mateo",
    descripcion:
      "Situada en el cantón de San Mateo, ofrece paseos a través de la granja conociendo distintas especies.",
    imagenes: [
      "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800&q=80",
      "https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=800&q=80",
    ],
    ficha: { accesibilidad: "Alta (Familiar)", clima: "Cálido", costoEntrada: "Consultar tarifa", horario: "8:00 am - 4:00 pm" },
    tags: ["familia", "naturaleza", "recreación"],
  },

  // ══════════════════════════════════════════════
  //  OROTINA — PARQUES ACUÁTICOS
  // ══════════════════════════════════════════════
  {
    id: "villa-fantasia",
    nombre: "Parque Acuático Villa Fantasía",
    zonaId: "orotina-mastate",
    zonaNombre: "El Mastate, Orotina",
    descripcion:
      "Destino popular que ofrece una variedad de piscinas y toboganes.",
    imagenes: [
      "https://images.unsplash.com/photo-1576014131795-d44019188d39?w=800&q=80",
      "https://images.unsplash.com/photo-1519315901367-f34f77c222ff?w=800&q=80",
    ],
    ficha: { accesibilidad: "Fácil", clima: "Cálido", costoEntrada: "Desde ₡3.500", horario: "9:00 am – 5:00 pm" },
    tags: ["recreación", "acuático", "familia"],
  },
  {
    id: "el-dorado",
    nombre: "Parque Acuático El Dorado",
    zonaId: "orotina-mastate",
    zonaNombre: "El Mastate, Orotina",
    descripcion:
      "Parque acuático con aspecto muy natural, destaca por sus aguas cristalinas.",
    imagenes: [
      "https://images.unsplash.com/photo-1519315901367-f34f77c222ff?w=800&q=80",
      "https://images.unsplash.com/photo-1576014131795-d44019188d39?w=800&q=80",
    ],
    ficha: { accesibilidad: "Fácil", clima: "Cálido", costoEntrada: "Desde ₡3.500", horario: "9:00 am – 5:00 pm" },
    tags: ["recreación", "acuático", "familia"],
  },

  // ══════════════════════════════════════════════
  //  GASTRONOMÍA
  // ══════════════════════════════════════════════
  {
    id: "santo-de-oro",
    nombre: "Restaurante Santo de Oro",
    zonaId: "san-mateo-poza-blanca",
    zonaNombre: "Poza Blanca, San Mateo",
    descripcion: "Ubicado en Poza Blanca, es muy conocido por su ambiente acogedor y su menú variado.",
    imagenes: [
      "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&q=80",
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80"
    ],
    ficha: { accesibilidad: "Fácil", clima: "Agradable", costoEntrada: "Según consumo", horario: "11:00 am - 9:00 pm" },
    tags: ["gastronomía", "acogedor"]
  },
  {
    id: "casa-victoria",
    nombre: "Casa Victoria",
    zonaId: "san-mateo-centro",
    zonaNombre: "San Mateo Centro",
    descripcion: "Excelente opción para quienes buscan un ambiente familiar y platillos con un toque casero y tradicional.",
    imagenes: [
      "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&q=80",
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80"
    ],
    ficha: { accesibilidad: "Fácil", clima: "Cálido", costoEntrada: "Según consumo", horario: "11:00 am - 10:00 pm" },
    tags: ["gastronomía", "tradicional", "familiar"]
  },
  {
    id: "mirador-aeromar",
    nombre: "Restaurante Mirador Aeromar",
    zonaId: "san-mateo-vista",
    zonaNombre: "Vista del Valle, San Mateo",
    descripcion: "Ideal si buscas disfrutar de una buena comida con una vista panorámica impresionante de la zona.",
    imagenes: [
      "https://images.unsplash.com/photo-1474511320723-9a56873571b7?w=800&q=80",
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&q=80"
    ],
    ficha: { accesibilidad: "Carretera pavimentada", clima: "Fresco", costoEntrada: "Según consumo", horario: "12:00 md - 10:00 pm" },
    tags: ["gastronomía", "mirador"]
  },
  {
    id: "cabernet",
    nombre: "Restaurante Cabernet",
    zonaId: "san-mateo",
    zonaNombre: "San Mateo",
    descripcion: "Ofrece una propuesta gastronómica un poco más elaborada, ideal para una cena tranquila.",
    imagenes: [
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=80",
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80"
    ],
    ficha: { accesibilidad: "Fácil", clima: "Agradable", costoEntrada: "Según consumo", horario: "5:00 pm - 11:00 pm" },
    tags: ["gastronomía", "elaborado", "cena"]
  },
  {
    id: "frenesi",
    nombre: "Bar y Restaurante Frenesí",
    zonaId: "san-mateo-centro",
    zonaNombre: "San Mateo Centro",
    descripcion: "Una opción más casual, ubicada cerca del centro de San Mateo, perfecta para disfrutar de bocas y bebidas.",
    imagenes: [
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&q=80",
      "https://images.unsplash.com/photo-1436018626274-89acd1d6ec9d?w=800&q=80"
    ],
    ficha: { accesibilidad: "Fácil", clima: "Cálido", costoEntrada: "Según consumo", horario: "4:00 pm - 12:00 mn" },
    tags: ["gastronomía", "casual", "bar"]
  }
];
