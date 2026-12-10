// /colombia-esencial-2027 — all trip copy comes verbatim from the operator's
// program as provided by RD Travel; only its layout is ours.

export const PAGE_PATH = "/colombia-esencial-2027";
export const CONTENT_NAME = "Colombia Esencial 2027";
export const TRIP_HINT = "Colombia Esencial 2027 desde Guadalajara (Bogotá, Cartagena, Medellín y Guatapé)";

export const WHATSAPP_NUMBER = "523338144369";
export const WHATSAPP_MESSAGE = "Hola RD Travel, me interesa Colombia Esencial 2027";

// Cartagena photo cropped from the operator flyer (no baked-in text).
export const heroImage: { src: string; alt: string } | null = {
  src: "/images/colombia-2027/cartagena-hero.webp",
  alt: "Calle colonial de Cartagena de Indias con balcones de colores y la cúpula de la catedral al fondo",
};

export const eyebrow = "Salidas grupales garantizadas 2027";
export const headlineMain = "Colombia Esencial 2027";
export const headlineSub = "desde Guadalajara";
export const headline = `${headlineMain} ${headlineSub}`;
export const subheadline = "9 días / 7 noches · Bogotá, Cartagena, Medellín y Guatapé";
export const price = "Desde $28,900 MXN";
export const priceDetail = "por persona en habitación doble o triple";
export const priceNote = "+ tasas de combustible 50 USD por persona";
export const deposit = "Aparta con $5,000 MXN por persona y paga en abonos";
export const depositValidity = "Vigente en diciembre 2026";
export const ctaLabel = "Quiero informes por WhatsApp";
export const formCtaLabel = "Quiero mi cotización";

export const metaDescription =
  "Colombia Esencial 2027 desde Guadalajara: 9 días / 7 noches en Bogotá, Cartagena, Medellín y Guatapé. Desde $28,900 MXN por persona en habitación doble o triple + tasas de combustible 50 USD. Aparta con $5,000 MXN.";

export const metaKeywords = [
  "Colombia Esencial 2027",
  "viaje a Colombia desde Guadalajara",
  "Cartagena",
  "Bogotá",
  "Medellín",
  "Guatapé",
  "salidas grupales Colombia 2027",
  "RD Travel",
];

export const destinations = [
  {
    name: "Bogotá",
    image: "/images/colombia-2027/bogota.webp",
    alt: "Vista nocturna de Bogotá con sus rascacielos iluminados",
    line: "Llegada al aeropuerto internacional El Dorado · Opcional: Catedral de Sal de Zipaquirá.",
  },
  {
    name: "Cartagena",
    image: "/images/colombia-2027/cartagena.webp",
    alt: "Torre del Reloj y ciudad amurallada de Cartagena frente al mar",
    line: "City Tour por la ciudad amurallada, la joya del Caribe colombiano.",
  },
  {
    name: "Medellín",
    image: "/images/colombia-2027/medellin.webp",
    alt: "Metro de Medellín cruzando el centro de la ciudad",
    line: "Plaza Botero, Pueblito Paisa, Metrocable y Comuna 13 (opcional).",
  },
  {
    name: "Guatapé",
    image: "/images/colombia-2027/guatape.webp",
    alt: "Calle empedrada de Guatapé con fachadas y zócalos de colores",
    line: "Fachadas con zócalos de colores y el imponente Peñón de Guatapé.",
  },
];

export const includes = [
  { icon: "solar:plane-bold-duotone", label: "Vuelo redondo Guadalajara – Bogotá operado por Viva Aerobús." },
  { icon: "solar:routing-2-bold-duotone", label: "Vuelos internos Cartagena – Medellín – Bogotá." },
  { icon: "solar:bus-bold-duotone", label: "Traslados: aeropuerto - hotel - aeropuerto." },
  { icon: "solar:bed-bold-duotone", label: "Hospedaje: 2 noches en Bogotá, 2 noches en Medellín, 3 noches en Cartagena." },
  { icon: "solar:map-bold-duotone", label: "City tour por Cartagena." },
  { icon: "solar:mountains-bold-duotone", label: "Visita a Guatapé y su Peñol." },
];

export const departures = {
  title: "Salidas grupales garantizadas 2027",
  months: [
    { month: "Enero", days: "27" },
    { month: "Febrero", days: "1, 10 y 17" },
    { month: "Abril", days: "17*" },
    { month: "Mayo", days: "13*" },
    { month: "Junio", days: "29**" },
    { month: "Agosto", days: "10, 17 y 26**" },
  ],
  footnotes: [
    "* Volando con Volaris, 8 días / 7 noches.",
    "** Suplemento de $3,000 MXN.",
  ],
};

export type ItineraryDay = { day: string; title: string; paragraphs: string[] };

export const itinerary: ItineraryDay[] = [
  {
    day: "Día 1",
    title: "Guadalajara",
    paragraphs: [
      "15:00 hrs. Cita en el aeropuerto de Guadalajara.",
      "18:35 hrs. Salida de nuestro vuelo internacional rumbo a Bogotá, Colombia.",
    ],
  },
  {
    day: "Día 2",
    title: "Guadalajara - Bogotá",
    paragraphs: [
      "Llegada al aeropuerto internacional El Dorado y traslado al hotel.",
      "Opcional: Tour a la Catedral de Sal de Zipaquirá. Primera maravilla de turismo en Colombia, es uno de los templos subterráneos más especiales del mundo. Ubicada a 180 m bajo tierra, es una hazaña de ingeniería y arquitectura, tallada dentro de las antiguas minas de sal. Para su construcción se extrajeron 250 mil toneladas de roca de sal. Se demoró casi todo el siglo XX para poder llevar a cabo esta construcción. Esta mina es la mayor reserva de roca de sal en el mundo.",
      "Cada rincón de la catedral cuenta la historia del sincretismo entre la fe cristiana y la cultura colombiana, por lo que su recorrido ofrece toda una experiencia sensorial. Al acceder a la mina se siente el olor mineral y la oscuridad toma posesión de todo. Después, un juego de luces descubre la roca tallada y los túneles que albergan estaciones del viacrucis. Al final hay acceso a tres naves: la del nacimiento y bautismo, la de la vida y la muerte y la de la resurrección, cada una con un altar.",
    ],
  },
  {
    day: "Día 3",
    title: "Bogotá - Cartagena",
    paragraphs: [
      "Después del desayuno en el hotel, nos reuniremos en el lobby para el traslado al aeropuerto y tomar nuestro primer vuelo interno con destino a Cartagena de Indias.",
      "A la llegada al Aeropuerto Internacional Rafael Núñez, realizaremos el traslado al hotel.",
      "Por la tarde, disfrutaremos de un encantador City Tour por la ciudad amurallada, donde recorreremos sus históricas calles empedradas, plazas llenas de vida, murallas coloniales y coloridas fachadas. Una experiencia ideal para sumergirse en el encanto y la magia de esta joya del Caribe colombiano.",
    ],
  },
  {
    day: "Día 4",
    title: "Cartagena",
    paragraphs: [
      "Desayuno en el hotel. Día libre.",
      "Opcional: Beach Club Bora Bora (regular o VIP). A tan solo 50 minutos de Cartagena, encontrarás este maravilloso club de playa en Islas del Rosario. Un sitio único para desconectarse de lo cotidiano y conectarse con el mar, el paisaje y el espíritu caribeño. Un oasis donde sentirás la buena vibra y la atención esmerada del staff. Un ambiente de fiesta constante, mágico y estimulante.",
      "Opcional: City Tour a Barranquilla. Conocida como la \"Puerta de Oro de Colombia\". Durante el recorrido podrás visitar lugares emblemáticos como la Ventana del Mundo, la Aleta del Tiburón y el Malecón del Río.",
      "Opcional: Chiva Rumbera. Por la noche, en un ambiente de fiesta que no podrías dejar pasar, tomar el tour en Chiva Rumbera por el centro de la ciudad.",
    ],
  },
  {
    day: "Día 5",
    title: "Cartagena",
    paragraphs: [
      "Desayuno en el hotel. Día libre.",
      "Opcional: Volcán Totumo. Disfruta de un baño de lodo medicinal y acceso a las instalaciones del hotel como piscina, camillas y acceso a playa. Incluye: transporte climatizado, guía turístico, almuerzo típico (pollo o pescado), retorno a la puerta del hotel. Opción de recorrer los manglares de la zona (no incluido).",
      "Opcional: Tour Playa Tranquila + Mapaches. Uno de los destinos más hermosos del Caribe colombiano. La experiencia incluye paseo en lancha rápida y tiempo libre para disfrutar del mar, realizar snorkel y recorrer manglares donde habitan mapaches en su entorno natural.",
    ],
  },
  {
    day: "Día 6",
    title: "Cartagena - Medellín",
    paragraphs: [
      "Desayuno en el hotel. Cita en el lobby del hotel para traslado al aeropuerto y tomar su siguiente vuelo con destino a Medellín. Llegada al Aeropuerto Internacional José María Córdova y traslado al hotel.",
      "Opcional: City Tour Medellín + Comuna 13. Una experiencia que combina historia, cultura y espectaculares vistas panorámicas de la ciudad. Conoce la Plaza Botero y el tradicional Pueblito Paisa, asciende en el Metrocable para admirar Medellín desde las alturas y adéntrate en la vibrante Comuna 13, reconocida por sus coloridos murales, expresiones artísticas y su extraordinaria transformación social.",
    ],
  },
  {
    day: "Día 7",
    title: "Medellín",
    paragraphs: [
      "Desayuno en el hotel. Una vez hayamos recargado energías visitaremos uno de los destinos más coloridos de toda Colombia: Guatapé. Este encantador pueblo es famoso por sus fachadas decoradas con zócalos de colores, su lago artificial y el imponente Peñón de Guatapé, una enorme roca de 220 metros de altura que ofrece una de las vistas panorámicas más impresionantes del país (ascenso con costo extra).",
      "Opcional: Bote por el Peñol. Disfruta la magia de uno de los destinos más coloridos de Colombia desde una perspectiva diferente. Un lugar perfecto para fotografías inolvidables.",
      "Opcional: Helicóptero Guatapé. Desde una vista privilegiada, tour en helicóptero por Guatapé (con costo extra).",
    ],
  },
  {
    day: "Día 8",
    title: "Medellín - Bogotá",
    paragraphs: [
      "Desayuno en el hotel. Cita en el lobby del hotel para traslado al aeropuerto y tomar el siguiente vuelo, con destino a Bogotá. Llegada al aeropuerto internacional El Dorado y traslado al hotel, para resguardo de equipaje.",
      "Día libre. Tour opcional: City tour por Bogotá.",
      "Por la noche cita en el hotel para traslado al aeropuerto.",
    ],
  },
  {
    day: "Día 9",
    title: "Bogotá - Guadalajara",
    paragraphs: [
      "01:25 hrs. Salida de nuestro vuelo directo hacia Guadalajara.",
      "05:45 hrs. Llegada al aeropuerto de Guadalajara.",
      "FIN DE NUESTROS SERVICIOS",
    ],
  },
];

export const notIncluded = [
  "Propinas.",
  "Excursiones opcionales.",
  "Alimentos no mencionados.",
  "Tasas de combustible 50 USD por persona. Pago por transferencia. (Para nuevas reservas a partir del 2 de julio de 2026.)",
];

export const hotels = [
  { city: "Bogotá", name: "NH Urban 26 Royal (4★)" },
  { city: "Cartagena", name: "Estelar Cartagena de Indias – Almirante Cartagena (5★)" },
  { city: "Medellín", name: "La Quinta by Wyndham Medellín (4★)" },
];

export const note =
  "El orden de las visitas puede alterarse, pero respetando siempre el contenido del programa.";

export const requirements = {
  adults:
    "Adultos: indispensable presentar pasaporte con vigencia de 6 meses; se sugiere llevar alguna otra identificación oficial.",
  minors: "Menores: presentar acta de nacimiento y pasaporte.",
  checkMig: "Reportar entrada al país a través del formulario Check-Mig en línea 24 horas antes del vuelo:",
  checkMigUrl: "https://apps.migracioncolombia.gov.co/pre-registro/es/DatosViaje",
};

// Replaces the site-wide "¿Y si me dejan plantado?" body (it mentions trips
// that need full payment; this one is apartado + abonos).
export const objectionBody =
  "Trabajamos con operadores mayoristas reconocidos. Apartas con $5,000 MXN por persona y pagas en abonos. Te mandamos comprobante de cada abono y, antes de pagar, te damos por escrito lo que incluye tu viaje.";

// FAQ answers only restate facts from the program above.
export const faq = [
  {
    question: "¿Cuánto cuesta y qué tengo que pagar aparte?",
    answer:
      "Desde $28,900 MXN por persona en habitación doble o triple, + tasas de combustible 50 USD por persona (pago por transferencia). No incluye propinas, excursiones opcionales ni alimentos no mencionados.",
  },
  {
    question: "¿Cómo aparto mi lugar?",
    answer: "Aparta con $5,000 MXN por persona y paga en abonos.",
  },
  {
    question: "¿De dónde sale el viaje?",
    answer:
      "De Guadalajara: vuelo redondo Guadalajara – Bogotá operado por Viva Aerobús. Las salidas del 17 de abril y 13 de mayo son volando con Volaris, 8 días / 7 noches.",
  },
  {
    question: "¿Qué fechas hay?",
    answer:
      "Salidas grupales garantizadas 2027: 27 de enero; 1, 10 y 17 de febrero; 17 de abril y 13 de mayo; 29 de junio; 10, 17 y 26 de agosto. Las de junio y agosto tienen suplemento de $3,000 MXN.",
  },
  {
    question: "¿Qué documentos necesito?",
    answer:
      "Adultos: pasaporte con vigencia de 6 meses (se sugiere llevar otra identificación oficial). Menores: acta de nacimiento y pasaporte. Además, reportar la entrada al país con el formulario Check-Mig en línea 24 horas antes del vuelo.",
  },
];
