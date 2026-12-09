export interface AtractivoTuristico {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  category: 'naturaleza' | 'historia' | 'cultura' | 'aventura' | 'ciudad';
  address: string;
  neighborhood: string;
  coordinates: { lat: number; lng: number };
  images: string[];
  featured: boolean;
  visitDuration: string;
  bestTime: string;
  difficulty: 'facil' | 'moderado' | 'dificil';
  priceRange: 'gratis' | 'bajo' | 'medio' | 'alto';
  tips: string[];
  highlights: string[];
  services: string[];
  contact?: {
    phone: string;
    website: string;
    email: string;
  };
  schedule?: {
    summer: string;
    winter: string;
  };
}

export const atractivos: AtractivoTuristico[] = [
  {
    id: 'atr-001',
    name: 'Costanera del Estrecho de Magallanes',
    slug: 'costanera-estrecho-magallanes',
    description: 'El paseo costero más austral de Chile continental, con 4.5 km de extensión frente al mítico Estrecho de Magallanes. Cuenta con ciclovía, esculturas patrimoniales (Hernando de Magallanes, El Ovejero, Monolito del Estrecho), miradores, zonas de picnic, juegos infantiles y la mejor vista de la ciudad hacia Tierra del Fuego. Ideal para caminatas al atardecer, avistamiento de aves y fotografía del Monte Tarn.',
    shortDescription: 'Paseo costero de 4.5 km con ciclovía, esculturas, miradores y la mejor vista al Estrecho.',
    category: 'ciudad',
    address: 'Av. Costanera, Punta Arenas',
    neighborhood: 'Costanera',
    coordinates: { lat: -53.1635, lng: -70.9150 },
    images: [
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200',
      'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1200',
    ],
    featured: true,
    visitDuration: '1-3 horas',
    bestTime: 'Todo el año. Atardeceres espectaculares en verano (22:00) y otoño.',
    difficulty: 'facil',
    priceRange: 'gratis',
    tips: [
      'Lleva cortavientos: el viento patagónico es constante',
      'Mejor luz para fotos: hora dorada (verano ~21:00, invierno ~17:30)',
      'Lleva binoculares para avistar aves y fauna marina',
      'La ciclovía conecta con el Monumento al Ovejero y el Cementerio Municipal',
    ],
    highlights: [
      'Monumento a Hernando de Magallanes',
      'Escultura El Ovejero (homenaje al trabajador rural)',
      'Monolito del Estrecho de Magallanes',
      'Muelle Prat y embarcaciones históricas',
      'Vista panorámica a Tierra del Fuego y Monte Tarn',
    ],
    services: ['Ciclovía', 'Baños públicos', 'Estacionamiento', 'Food trucks (verano)', 'Bancas y miradores'],
    contact: {
      phone: '+56 61 222 3344',
      website: 'https://puntaarenas.cl/turismo/costanera',
      email: 'turismo@munipuntaarenas.cl',
    },
    schedule: {
      summer: 'Abierto 24 horas',
      winter: 'Abierto 24 horas (precaución con hielo)',
    },
  },
  {
    id: 'atr-002',
    name: 'Fuerte Bulnes',
    slug: 'fuerte-bulnes',
    description: 'Réplica exacta del primer fuerte chileno en el Estrecho de Magallanes (1843), ubicado en el Parque del Estrecho de Magallanes a 58 km al sur de Punta Arenas. El sitio original fundacional donde se tomó posesión del territorio. Incluye museo de sitio, centro de interpretación, senderos interpretativos, réplica de la goleta Ancud y vistas panorámicas al Estrecho.',
    shortDescription: 'Réplica del primer fuerte chileno (1843) en el Parque del Estrecho. Museo, goleta Ancud y senderos.',
    category: 'historia',
    address: 'Parque del Estrecho de Magallanes, Km 58 Ruta 9 Sur',
    neighborhood: 'Sector Fuerte Bulnes',
    coordinates: { lat: -53.6358, lng: -70.9317 },
    images: [
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200',
      'https://images.unsplash.com/photo-1472396961693-142e6e269027?w=1200',
    ],
    featured: true,
    visitDuration: '3-4 horas (incluye traslado)',
    bestTime: 'Octubre a abril. Verano: días largos. Invierno: paisajes nevados espectaculares.',
    difficulty: 'facil',
    priceRange: 'medio',
    tips: [
      'Reserva tour con traslado incluido desde Punta Arenas (1h 15min cada tramo)',
      'Lleva ropa de abrigo en capas, cortavientos y calzado cerrado',
      'El centro de interpretación tiene café y baños',
      'Combina con visita al Monumento Natural Los Pingüinos en Isla Magdalena',
    ],
    highlights: [
      'Réplica del Fuerte Bulnes (1843) con palizadas y cañones',
      'Réplica de la Goleta Ancud (embarcación fundacional)',
      'Centro de Interpretación del Estrecho de Magallanes',
      'Senderos interpretativos con flora/fauna patagónica',
      'Mirador al Estrecho y Cabo Froward',
    ],
    services: ['Museo de sitio', 'Cafetería', 'Baños', 'Estacionamiento', 'Guías bilingües', 'Tienda de souvenirs'],
    contact: {
      phone: '+56 61 224 5678',
      website: 'https://parqueestrecho.cl',
      email: 'info@parqueestrecho.cl',
    },
    schedule: {
      summer: '09:00 - 19:00 (último ingreso 18:00)',
      winter: '10:00 - 17:00 (último ingreso 16:00)',
    },
  },
  {
    id: 'atr-003',
    name: 'Reserva Nacional Magallanes',
    slug: 'reserva-nacional-magallanes',
    description: 'Área protegida de 19.625 hectáreas a solo 7 km de Punta Arenas. Bosques de lenga y coigüe, fauna nativa (pumas, zorros, caranchos, carpinteros) y senderos de trekking de variada dificultad. El sendero "Los Lengas" (2h ida y vuelta) llega a mirador con vista panorámica de la ciudad, Estrecho y Tierra del Fuego. Ideal para mountain bike y observación de aves.',
    shortDescription: 'Bosque nativo a 7 km de la ciudad. Senderos, mirador panorámico, fauna y mountain bike.',
    category: 'naturaleza',
    address: 'Ruta 9 Norte Km 7, Punta Arenas',
    neighborhood: 'Sector Reserva Magallanes',
    coordinates: { lat: -53.1125, lng: -70.8789 },
    images: [
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200',
      'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1200',
    ],
    featured: true,
    visitDuration: '2-5 horas',
    bestTime: 'Todo el año. Verano: trekking y mountain bike. Invierno: raquetas de nieve (consultar estado senderos).',
    difficulty: 'moderado',
    priceRange: 'bajo',
    tips: [
      'Registro obligatorio en portón de ingreso (gratuito, lleva carnet)',
      'Sendero "Los Lengas" (4.5 km, 2h): mirador 360° imperdible',
      'Sendero "Las Minas" (2 km, 1h): restos de mina de carbón histórica',
      'Lleva agua, snacks, protector solar y ropa de abrigo',
      'Prohibido hacer fuego, acampar fuera de zonas habilitadas y alimentar fauna',
    ],
    highlights: [
      'Mirador panorámico: ciudad, Estrecho, Tierra del Fuego, Monte Sarmiento',
      'Bosque de lengas y coigües centenarios',
      'Fauna: pumas (avistamiento raro), zorros chilla, caranchos, carpinteros negros',
      'Restos arqueológicos de mina de carbón (siglo XIX)',
      'Circuitos de mountain bike señalizados',
    ],
    services: ['Guardaparques', 'Baños en portón', 'Áreas de picnic', 'Señalética senderos', 'Mapas gratis'],
    contact: {
      phone: '+56 61 234 5678',
      website: 'https://conaf.cl/parques/reserva-nacional-magallanes',
      email: 'reservamagallanes@conaf.cl',
    },
    schedule: {
      summer: '08:30 - 20:00 (ingreso hasta 18:00)',
      winter: '09:00 - 17:00 (ingreso hasta 15:00, según nieve)',
    },
  },
  {
    id: 'atr-004',
    name: 'Zona Franca de Punta Arenas',
    slug: 'zona-franca-punta-arenas',
    description: 'El centro comercial libre de impuestos más austral del mundo. Más de 150 módulos distribuidos en 4 pabellones: electrónica, perfumería, cosméticos, ropa outdoor, juguetes, licores, chocolates, artículos de hogar y souvenirs patagónicos. Experiencia de compra única con precios sin IVA. Patio de comidas con opciones locales y estacionamiento gratuito para 800 vehículos.',
    shortDescription: 'Centro comercial libre de impuestos: 150+ módulos, electrónica, perfumería, ropa outdoor, chocolates.',
    category: 'ciudad',
    address: 'Av. Bulnes 0455, Punta Arenas',
    neighborhood: 'Zona Franca',
    coordinates: { lat: -53.1402, lng: -70.8956 },
    images: [
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200',
      'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200',
    ],
    featured: true,
    visitDuration: '2-4 horas',
    bestTime: 'Todo el año. Evita fines de semana largos y temporada alta (enero-febrero) por aglomeraciones.',
    difficulty: 'facil',
    priceRange: 'variable',
    tips: [
      'Lleva DNI/pasaporte para compras (límite USD 500 por persona/mes sin impuestos)',
      'Mejores precios: electrónica, perfumes, chocolates, licores, ropa outdoor técnica',
      'Pide factura para tramitar devolución IVA si eres turista extranjero',
      'Patio de comidas: prueba centolla y cordero en módulos de comida típica',
    ],
    highlights: [
      'Pabellón Electrónica: cámaras, drones, accesorios outdoor',
      'Pabellón Perfumería: marcas premium sin IVA',
      'Pabellón Ropa Outdoor: marcas técnicas para trekking/ski',
      'Módulos Souvenirs: artesanía local, lana, cuero, calafate',
      'Patio de comidas con vista al Estrecho',
    ],
    services: ['Estacionamiento gratis (800 cupos)', 'WiFi gratis', 'Cambio de moneda', 'Tax Free / Global Blue', 'Lockers', 'Baños familiares', 'Sillas de ruedas'],
    contact: {
      phone: '+56 61 230 2233',
      website: 'https://zonafranca.cl',
      email: 'info@zonafranca.cl',
    },
    schedule: {
      summer: '10:00 - 21:00',
      winter: '10:00 - 20:00 (domingos 11:00 - 19:00)',
    },
  },
  {
    id: 'atr-005',
    name: 'Isla Magdalena - Monumento Natural Los Pingüinos',
    slug: 'isla-magdalena-pinguinos',
    description: 'Santuario de pingüinos de Magallanes a 35 km (2h navegación) desde Punta Arenas. Colonia de ~60.000 parejas reproductivas (octubre-marzo). Sendero circular de 800m entre nidos con pingüinos a metros de distancia. Faro histórico (1902) y centro de interpretación. Navegación por Estrecho con avistamiento frecuente de delfines australes, lobos marinos y aves.',
    shortDescription: 'Colonia de 60.000 pingüinos de Magallanes. Sendero entre nidos, faro histórico y navegación por el Estrecho.',
    category: 'naturaleza',
    address: 'Estrecho de Magallanes, 35 km al noreste de Punta Arenas',
    neighborhood: 'Isla Magdalena',
    coordinates: { lat: -52.9167, lng: -70.5833 },
    images: [
      'https://images.unsplash.com/photo-1559536930-333f8190af07?w=1200',
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200',
    ],
    featured: true,
    visitDuration: 'Medio día (4-5 horas con navegación)',
    bestTime: 'Octubre a marzo (temporada reproductiva). Pico: diciembre-enero (pichones).',
    difficulty: 'facil',
    priceRange: 'alto',
    tips: [
      'Reserva con anticipación (cupos limitados por CONAF)',
      'Lleva cortavientos impermeable, gorro, guantes y calzado antideslizante',
      'No tocar ni alimentar pingüinos (multa hasta 50 UTM)',
      'Mareos frecuentes: toma pastilla antiemética 30 min antes',
      'Cámara con zoom: no uses flash cerca de los nidos',
    ],
    highlights: [
      'Colonia de ~120.000 pingüinos de Magallanes (oct-mar)',
      'Sendero 800m entre nidos (pingüinos a <1 metro)',
      'Faro Histórico Magdalena (1902), 13m altura',
      'Centro de Interpretación CONAF',
      'Navegación por Estrecho: delfines, lobos marinos, cormoranes',
    ],
    services: ['Navegación ida/vuelta', 'Guía naturalista', 'Almuerzo box lunch', 'Baños en muelle', 'Botiquín a bordo'],
    contact: {
      phone: '+56 61 224 5678',
      website: 'https://conaf.cl/parques/monumento-natural-los-pinguinos',
      email: 'pinguinos@conaf.cl',
    },
    schedule: {
      summer: 'Salidas 07:00 y 10:30 (sujeto a clima). Retorno ~13:00 y 16:30',
      winter: 'Cerrado (temporada pingüinos: oct-mar)',
    },
  },
  {
    id: 'atr-006',
    name: 'Cementerio Municipal de Punta Arenas',
    slug: 'cementerio-municipal-punta-arenas',
    description: 'Uno de los cementerios más bellos de Chile y Sudamérica, declarado Monumento Nacional. Inaugurado en 1894, refleja la historia de la colonización patagónica con mausoleos de familias pioneras (Braun, Menéndez, Behety), arquitectura ecléctica, esculturas de mármol de Carrara y un imponente portón de hierro forjado. El ciprés centenario en la entrada y la avenida principal son icónicos.',
    shortDescription: 'Monumento Nacional con mausoleos de familias pioneras, esculturas de mármol y arquitectura patrimonial.',
    category: 'historia',
    address: 'Av. Bulnes 01850, Punta Arenas',
    neighborhood: 'Norte',
    coordinates: { lat: -53.1489, lng: -70.8972 },
    images: [
      'https://images.unsplash.com/photo-1518821932828-9a4d411d7b5a?w=1200',
    ],
    featured: false,
    visitDuration: '1-2 horas',
    bestTime: 'Todo el año. Mañanas para mejor luz fotográfica.',
    difficulty: 'facil',
    priceRange: 'gratis',
    tips: [
      'Respeta el silencio y la solemnidad del lugar',
      'Fotografía permitida sin flash en interiores',
      'Busca los mausoleos: Braun-Menéndez, Behety, Osorio, Cousiño',
      'El portón principal fue traído de Europa en piezas',
      'Combina con visita a Costanera (ciclovía conecta ambos)',
    ],
    highlights: [
      'Portón de hierro forjado (estilo art nouveau)',
      'Mausoleo familia Braun-Menéndez (mármol Carrara)',
      'Avenida principal con cipreses centenarios',
      'Escultura "El Ángel" de mármol blanco',
      'Panteón de los Bomberos y Fuerza Aérea',
    ],
    services: ['Administración en horario oficina', 'Baños', 'Estacionamiento calle', 'Plano gratuito en entrada'],
    contact: {
      phone: '+56 61 225 6677',
      website: 'https://puntaarenas.cl/cementerio',
      email: 'cementerio@munipuntaarenas.cl',
    },
    schedule: {
      summer: '08:00 - 20:00',
      winter: '08:00 - 18:00',
    },
  },
  {
    id: 'atr-007',
    name: 'Museo Nao Victoria',
    slug: 'museo-nao-victoria',
    description: 'Museo al aire libre con réplicas exactas a escala real de las embarcaciones que marcaron la historia del Estrecho: Nao Victoria (primera circunnavegación, Magallanes-Elcano 1522), Goleta Ancud (toma de posesión 1843), HMS Beagle (Darwin 1830s) y James Caird (Shackleton 1916). Ubicado a 7.5 km al norte, junto al Estrecho. Permite subir a bordo y vivir la historia naval.',
    shortDescription: 'Réplicas a escala real: Nao Victoria, Goleta Ancud, HMS Beagle, James Caird. Museo naval interactivo.',
    category: 'historia',
    address: 'Ruta 9 Norte Km 7.5, Punta Arenas',
    neighborhood: 'Sector Museo Nao Victoria',
    coordinates: { lat: -53.1089, lng: -70.8756 },
    images: [
      'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1200',
    ],
    featured: false,
    visitDuration: '1.5-2 horas',
    bestTime: 'Todo el año. Verano: días largos para explorar con calma.',
    difficulty: 'facil',
    priceRange: 'bajo',
    tips: [
      'Se puede subir a bordo de todas las embarcaciones',
      'Guías con relatos históricos de cada nave',
      'Tienda con réplicas, libros y souvenirs navales',
      'Combina con Reserva Nacional Magallanes (mismo sector)',
      'Lleva cortavientos: zona muy expuesta al viento',
    ],
    highlights: [
      'Nao Victoria: réplica exacta nave de Magallanes/Elcano',
      'Goleta Ancud: toma de posesión del Estrecho (1843)',
      'HMS Beagle: viaje de Darwin por Patagonia',
      'James Caird: epopeya de Shackleton en Antártica',
      'Vista privilegiada al Estrecho desde la costa',
    ],
    services: ['Guías bilingües', 'Tienda souvenirs', 'Baños', 'Estacionamiento', 'Cafetería pequeña'],
    contact: {
      phone: '+56 61 234 1122',
      website: 'https://naovictoria.cl',
      email: 'info@naovictoria.cl',
    },
    schedule: {
      summer: '09:00 - 19:00',
      winter: '10:00 - 17:00',
    },
  },
  {
    id: 'atr-008',
    name: 'Plaza de Armas Muñoz Gamero',
    slug: 'plaza-de-armas-munoz-gamero',
    description: 'El corazón histórico y social de Punta Arenas. Plaza fundacional (1848) rodeada de edificios patrimoniales: Municipalidad, Catedral, Hotel Cabo de Hornos, Club de la Unión y mansiones de la época de oro ovina. En el centro, el monumento a Hernando de Magallanes (1920) con la leyenda "quien lo toque, regresa a Punta Arenas". Árboles centenarios, fuentes y constante vida urbana.',
    shortDescription: 'Plaza fundacional rodeada de patrimonio: Municipalidad, Catedral, mansiones pioneras. Monumento a Magallanes.',
    category: 'cultura',
    address: 'Plaza Muñoz Gamero, Punta Arenas',
    neighborhood: 'Centro Histórico',
    coordinates: { lat: -53.1628, lng: -70.9081 },
    images: [
      'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1200',
    ],
    featured: false,
    visitDuration: '30 min - 1 hora',
    bestTime: 'Todo el año. Tardes para vida local; mañanas para fotos sin gente.',
    difficulty: 'facil',
    priceRange: 'gratis',
    tips: [
      'Toca el pie del monumento a Magallanes: tradición local dice que aseguras tu regreso',
      'Visita la Catedral (lado norte): vitrales y arquitectura neoclásica',
      'Café en terrazas del Hotel Cabo de Hornos o Club de la Unión',
      'Free walking tours salen de aquí (consulta horarios en turismo)',
      'Navidad: árbol gigante y pesebre patagónico',
    ],
    highlights: [
      'Monumento a Hernando de Magallanes (bronce, 1920)',
      'Catedral Sagrado Corazón (1892-1900)',
      'Edificio Municipalidad (1914, estilo neoclásico)',
      'Mansiones patrimonio: Braun-Menéndez, Paz, Riquelme',
      'Árboles centenarios: araucarias, cipreses, robles',
    ],
    services: ['Oficina de Información Turística (catedral)', 'Baños públicos', 'WiFi zona plaza', 'Bancas', 'Iluminación nocturna'],
    contact: {
      phone: '+56 61 222 3344',
      website: 'https://puntaarenas.cl/turismo',
      email: 'turismo@munipuntaarenas.cl',
    },
    schedule: {
      summer: 'Abierta 24 horas',
      winter: 'Abierta 24 horas',
    },
  },
];

export function getAtractivoById(id: string): AtractivoTuristico | undefined {
  return atractivos.find(a => a.id === id);
}

export function getAtractivoBySlug(slug: string): AtractivoTuristico | undefined {
  return atractivos.find(a => a.slug === slug);
}

export function getFeaturedAtractivos(): AtractivoTuristico[] {
  return atractivos.filter(a => a.featured);
}

export function getAtractivosByCategory(category: AtractivoTuristico['category']): AtractivoTuristico[] {
  return atractivos.filter(a => a.category === category);
}

export function getAllAtractivos(): AtractivoTuristico[] {
  return atractivos;
}