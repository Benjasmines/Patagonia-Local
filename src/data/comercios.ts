export interface Comercio {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  subcategory: string;
  description: string;
  shortDescription: string;
  address: string;
  neighborhood: string;
  phone: string;
  whatsapp: string;
  email?: string;
  website?: string;
  instagram?: string;
  facebook?: string;
  hours: BusinessHours;
  images: string[];
  featured: boolean;
  verified: boolean;
  rating: number;
  reviewCount: number;
  priceRange: 1 | 2 | 3 | 4;
  tags: string[];
  coordinates: {
    lat: number;
    lng: number;
  };
  services: string[];
  paymentMethods: string[];
  createdAt: string;
  updatedAt: string;
}

export interface BusinessHours {
  monday: DayHours;
  tuesday: DayHours;
  wednesday: DayHours;
  thursday: DayHours;
  friday: DayHours;
  saturday: DayHours;
  sunday: DayHours;
}

export interface DayHours {
  open: string;
  close: string;
  closed: boolean;
  note?: string;
}

export const comercios: Comercio[] = [
  {
    id: 'com-001',
    name: 'La Marmita',
    slug: 'la-marmita',
    categoryId: 'gastronomia',
    subcategory: 'Restaurant',
    description: 'Restaurant emblemático de Punta Arenas especializado en cocina patagónica con productos locales. Ofrecemos centolla, cordero al palo, merluza austral y exquisitos postres con calafate. Ambiente acogedor con vista al Estrecho de Magallanes.',
    shortDescription: 'Cocina patagónica auténtica con vista al Estrecho. Especialistas en centolla y cordero al palo.',
    address: 'Av. Colón 1240, Punta Arenas',
    neighborhood: 'Centro',
    phone: '+56 61 223 4567',
    whatsapp: '+56912345678',
    email: 'reservas@lamarmita.cl',
    website: 'https://lamarmita.cl',
    instagram: '@lamarmitapuntaarenas',
    facebook: 'LaMarmitaPuntaArenas',
    hours: {
      monday: { open: '12:00', close: '23:00', closed: false },
      tuesday: { open: '12:00', close: '23:00', closed: false },
      wednesday: { open: '12:00', close: '23:00', closed: false },
      thursday: { open: '12:00', close: '23:00', closed: false },
      friday: { open: '12:00', close: '00:00', closed: false },
      saturday: { open: '13:00', close: '00:00', closed: false },
      sunday: { open: '13:00', close: '22:00', closed: false },
    },
    images: [
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800',
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800',
    ],
    featured: true,
    verified: true,
    rating: 4.8,
    reviewCount: 342,
    priceRange: 3,
    tags: ['centolla', 'cordero', 'patagónico', 'vista estrecho', 'reservas', 'estacionamiento'],
    coordinates: { lat: -53.1638, lng: -70.9171 },
    services: ['Reservas online', 'Delivery', 'Take away', 'Eventos privados', 'Terraza', 'WiFi'],
    paymentMethods: ['Efectivo', 'Débito', 'Crédito', 'Transferencia'],
    createdAt: '2023-01-15T10:00:00Z',
    updatedAt: '2024-11-20T14:30:00Z',
  },
  {
    id: 'com-002',
    name: 'Hotel Cabo de Hornos',
    slug: 'hotel-cabo-de-hornos',
    categoryId: 'alojamiento',
    subcategory: 'Hotel 4 estrellas',
    description: 'Hotel icónico en el corazón de Punta Arenas con 117 habitaciones, restaurant, bar, centro de eventos y spa. Ubicado frente a la Plaza de Armas, ofrece la mejor base para explorar la Patagonia chilena.',
    shortDescription: 'Hotel 4 estrellas frente a Plaza de Armas. Spa, restaurant y centro de eventos.',
    address: 'Muñoz Gamero 1065, Punta Arenas',
    neighborhood: 'Centro Histórico',
    phone: '+56 61 229 8000',
    whatsapp: '+56987654321',
    email: 'reservas@hotelcabodehornos.cl',
    website: 'https://hotelcabodehornos.cl',
    instagram: '@hotelcabodehornos',
    facebook: 'HotelCaboDeHornos',
    hours: {
      monday: { open: '00:00', close: '23:59', closed: false, note: 'Recepción 24h' },
      tuesday: { open: '00:00', close: '23:59', closed: false, note: 'Recepción 24h' },
      wednesday: { open: '00:00', close: '23:59', closed: false, note: 'Recepción 24h' },
      thursday: { open: '00:00', close: '23:59', closed: false, note: 'Recepción 24h' },
      friday: { open: '00:00', close: '23:59', closed: false, note: 'Recepción 24h' },
      saturday: { open: '00:00', close: '23:59', closed: false, note: 'Recepción 24h' },
      sunday: { open: '00:00', close: '23:59', closed: false, note: 'Recepción 24h' },
    },
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
    ],
    featured: true,
    verified: true,
    rating: 4.6,
    reviewCount: 1287,
    priceRange: 4,
    tags: ['4 estrellas', 'spa', 'centro eventos', 'plaza armas', 'desayuno incluido', 'estacionamiento'],
    coordinates: { lat: -53.1628, lng: -70.9081 },
    services: ['WiFi gratis', 'Desayuno buffet', 'Spa', 'Gimnasio', 'Business center', 'Lavandería', 'Room service 24h'],
    paymentMethods: ['Efectivo', 'Débito', 'Crédito', 'Transferencia', 'Booking.com', 'Expedia'],
    createdAt: '2022-03-10T09:00:00Z',
    updatedAt: '2024-10-15T11:00:00Z',
  },
  {
    id: 'com-003',
    name: 'Australis Expediciones',
    slug: 'australis-expediciones',
    categoryId: 'turismo',
    subcategory: 'Agencia de tours',
    description: 'Agencia local con 15 años de experiencia en excursiones por la Patagonia. Tours a Torres del Paine, navegación a glaciares, avistamiento de pingüinos en Isla Magdalena, trekking en Reserva Magallanes y city tours históricos.',
    shortDescription: 'Tours a Torres del Paine, pingüinos en Magdalena, glaciares y city tours. Guías locales expertos.',
    address: 'O\'Higgins 1025, Of. 302, Punta Arenas',
    neighborhood: 'Centro',
    phone: '+56 61 224 5678',
    whatsapp: '+56955554444',
    email: 'info@australisexpediciones.cl',
    website: 'https://australisexpediciones.cl',
    instagram: '@australisexpediciones',
    facebook: 'AustralisExpediciones',
    hours: {
      monday: { open: '08:30', close: '19:00', closed: false },
      tuesday: { open: '08:30', close: '19:00', closed: false },
      wednesday: { open: '08:30', close: '19:00', closed: false },
      thursday: { open: '08:30', close: '19:00', closed: false },
      friday: { open: '08:30', close: '19:00', closed: false },
      saturday: { open: '09:00', close: '14:00', closed: false },
      sunday: { open: '00:00', close: '00:00', closed: true },
    },
    images: [
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800',
      'https://images.unsplash.com/photo-1472396961693-142e6e269027?w=800',
    ],
    featured: true,
    verified: true,
    rating: 4.9,
    reviewCount: 567,
    priceRange: 3,
    tags: ['torres del paine', 'pingüinos', 'glaciares', 'trekking', 'navegación', 'guías certificados'],
    coordinates: { lat: -53.1612, lng: -70.9098 },
    services: ['Reserva online', 'Traslados incluidos', 'Guías bilingües', 'Equipo de trekking', 'Snacks y agua', 'Seguro de viaje'],
    paymentMethods: ['Efectivo', 'Débito', 'Crédito', 'Transferencia', 'PayPal'],
    createdAt: '2021-08-20T10:00:00Z',
    updatedAt: '2024-11-28T16:45:00Z',
  },
  {
    id: 'com-004',
    name: 'Kau Kú Artesanías',
    slug: 'kau-ku-artesanias',
    categoryId: 'comercio',
    subcategory: 'Artesanía y souvenirs',
    description: 'Tienda de artesanía local con productos de artesanos de Magallanes. Trabajos en cuero, madera, lana de oveja, cerámica y joyería con motivos selk\'nam y kawésqar. Comercio justo y certificado.',
    shortDescription: 'Artesanía magallánica auténtica: cuero, lana, madera y cerámica. Comercio justo certificado.',
    address: 'Av. Bulnes 0455, Local 12, Zona Franca',
    neighborhood: 'Zona Franca',
    phone: '+56 61 234 5678',
    whatsapp: '+56933332222',
    email: 'ventas@kauku.cl',
    website: 'https://kauku.cl',
    instagram: '@kaukuartesanias',
    facebook: 'KauKuArtesanias',
    hours: {
      monday: { open: '10:00', close: '20:00', closed: false },
      tuesday: { open: '10:00', close: '20:00', closed: false },
      wednesday: { open: '10:00', close: '20:00', closed: false },
      thursday: { open: '10:00', close: '20:00', closed: false },
      friday: { open: '10:00', close: '21:00', closed: false },
      saturday: { open: '10:00', close: '21:00', closed: false },
      sunday: { open: '11:00', close: '19:00', closed: false },
    },
    images: [
      'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=800',
      'https://images.unsplash.com/photo-1601924582970-9238bcb495d9?w=800',
    ],
    featured: true,
    verified: true,
    rating: 4.7,
    reviewCount: 234,
    priceRange: 2,
    tags: ['artesanía local', 'comercio justo', 'lana', 'cuero', 'madera', 'souvenirs', 'zona franca'],
    coordinates: { lat: -53.1402, lng: -70.8956 },
    services: ['Envíos a todo Chile', 'Envoltorio de regalo', 'Personalización', 'Tarjeta de regalo'],
    paymentMethods: ['Efectivo', 'Débito', 'Crédito', 'Transferencia'],
    createdAt: '2022-11-05T12:00:00Z',
    updatedAt: '2024-11-10T10:00:00Z',
  },
  {
    id: 'com-005',
    name: 'Farmacia Cruz Verde Punta Arenas',
    slug: 'farmacia-cruz-verde-punta-arenas',
    categoryId: 'salud',
    subcategory: 'Farmacia de turno',
    description: 'Farmacia de cadena con atención 24 horas en turnos rotativos. Amplio stock de medicamentos, dermocosmética, productos naturales y ortopedia. Servicio de entrega a domicilio y toma de presión gratuita.',
    shortDescription: 'Farmacia 24h en turnos. Medicamentos, dermocosmética, entrega a domicilio.',
    address: 'Av. Colón 0855, Punta Arenas',
    neighborhood: 'Centro',
    phone: '+56 61 222 3344',
    whatsapp: '+56944443333',
    email: 'puntaarenas@cruzverde.cl',
    website: 'https://cruzverde.cl',
    instagram: '@cruzverde_cl',
    facebook: 'CruzVerdeChile',
    hours: {
      monday: { open: '08:30', close: '22:00', closed: false, note: 'Turno 24h rotativo' },
      tuesday: { open: '08:30', close: '22:00', closed: false, note: 'Turno 24h rotativo' },
      wednesday: { open: '08:30', close: '22:00', closed: false, note: 'Turno 24h rotativo' },
      thursday: { open: '08:30', close: '22:00', closed: false, note: 'Turno 24h rotativo' },
      friday: { open: '08:30', close: '22:00', closed: false, note: 'Turno 24h rotativo' },
      saturday: { open: '09:00', close: '21:00', closed: false, note: 'Turno 24h rotativo' },
      sunday: { open: '10:00', close: '20:00', closed: false, note: 'Turno 24h rotativo' },
    },
    images: [
      'https://images.unsplash.com/photo-1587402092301-725e37c70fd8?w=800',
    ],
    featured: false,
    verified: true,
    rating: 4.3,
    reviewCount: 189,
    priceRange: 2,
    tags: ['24 horas', 'turno', 'delivery', 'dermocosmética', 'ortopedia', 'presión gratis'],
    coordinates: { lat: -53.1601, lng: -70.9102 },
    services: ['Delivery', 'Toma presión gratis', 'Asesoría farmacéutica', 'Preparación magistral', 'Vacunación'],
    paymentMethods: ['Efectivo', 'Débito', 'Crédito', 'Fonasa', 'Isapre'],
    createdAt: '2020-05-01T08:00:00Z',
    updatedAt: '2024-11-01T12:00:00Z',
  },
  {
    id: 'com-006',
    name: 'Taller Mecánico Patagonia',
    slug: 'taller-mecanico-patagonia',
    categoryId: 'automotriz',
    subcategory: 'Taller multimarca',
    description: 'Taller mecánico especializado en vehículos 4x4 y todo terreno. Mantenimiento preventivo, reparación de motores diésel/gasolina, sistema de inyección, frenos, suspensión y alineación computarizada. Repuestos originales y alternativos.',
    shortDescription: 'Especialistas en 4x4 y todo terreno. Mantenimiento, inyección, frenos y alineación computarizada.',
    address: 'Ruta 9 Norte Km 3.5, Punta Arenas',
    neighborhood: 'Zona Industrial Norte',
    phone: '+56 61 234 1122',
    whatsapp: '+56966665555',
    email: 'contacto@tallerpatagonia.cl',
    website: 'https://tallerpatagonia.cl',
    instagram: '@tallerpatagonia',
    facebook: 'TallerMecanicoPatagonia',
    hours: {
      monday: { open: '08:00', close: '18:30', closed: false },
      tuesday: { open: '08:00', close: '18:30', closed: false },
      wednesday: { open: '08:00', close: '18:30', closed: false },
      thursday: { open: '08:00', close: '18:30', closed: false },
      friday: { open: '08:00', close: '18:00', closed: false },
      saturday: { open: '09:00', close: '13:00', closed: false },
      sunday: { open: '00:00', close: '00:00', closed: true },
    },
    images: [
      'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800',
    ],
    featured: false,
    verified: true,
    rating: 4.5,
    reviewCount: 156,
    priceRange: 2,
    tags: ['4x4', 'todo terreno', 'diésel', 'inyección', 'alineación', 'frenos', 'suspensión'],
    coordinates: { lat: -53.1321, lng: -70.8876 },
    services: ['Diagnóstico computarizado', 'Mantenimiento 4x4', 'Reparación inyección', 'Alineación 3D', 'Cambio aceite', 'Revisión pre-viaje'],
    paymentMethods: ['Efectivo', 'Débito', 'Crédito', 'Transferencia'],
    createdAt: '2021-03-12T09:00:00Z',
    updatedAt: '2024-10-20T15:30:00Z',
  },
  {
    id: 'com-007',
    name: 'Ferretería El Magallanes',
    slug: 'ferreteria-el-magallanes',
    categoryId: 'construccion',
    subcategory: 'Ferretería',
    description: 'Ferretería tradicional con más de 40 años en Punta Arenas. Amplio stock en herramientas, materiales de construcción, pintura, plomería, electricidad, cerrajería y artículos para el hogar. Asesoría técnica especializada.',
    shortDescription: '40 años surtiendo a Magallanes. Herramientas, construcción, pintura, plomería y electricidad.',
    address: 'Av. Bulnes 0123, Punta Arenas',
    neighborhood: 'Centro',
    phone: '+56 61 225 6677',
    whatsapp: '+56977776666',
    email: 'ventas@ferreteriaelmagallanes.cl',
    website: 'https://ferreteriaelmagallanes.cl',
    instagram: '@ferreteriaelmagallanes',
    facebook: 'FerreteriaElMagallanes',
    hours: {
      monday: { open: '08:30', close: '19:00', closed: false },
      tuesday: { open: '08:30', close: '19:00', closed: false },
      wednesday: { open: '08:30', close: '19:00', closed: false },
      thursday: { open: '08:30', close: '19:00', closed: false },
      friday: { open: '08:30', close: '19:00', closed: false },
      saturday: { open: '09:00', close: '14:00', closed: false },
      sunday: { open: '00:00', close: '00:00', closed: true },
    },
    images: [
      'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800',
    ],
    featured: false,
    verified: true,
    rating: 4.6,
    reviewCount: 298,
    priceRange: 2,
    tags: ['herramientas', 'construcción', 'pintura', 'plomería', 'electricidad', 'cerrajería', 'hogar'],
    coordinates: { lat: -53.1589, lng: -70.9072 },
    services: ['Corte de madera', 'Copiado de llaves', 'Preparación pinturas', 'Asesoría técnica', 'Despacho a obra'],
    paymentMethods: ['Efectivo', 'Débito', 'Crédito', 'Transferencia', 'Cuenta corriente'],
    createdAt: '1984-03-01T00:00:00Z',
    updatedAt: '2024-11-15T10:00:00Z',
  },
  {
    id: 'com-008',
    name: 'Estudio Jurídico Austral',
    slug: 'estudio-juridico-austral',
    categoryId: 'profesionales',
    subcategory: 'Abogados',
    description: 'Estudio jurídico integral con especialistas en derecho civil, laboral, comercial, familia y minero. Atención a personas naturales y empresas. Tramitación judicial y extrajudicial. Asesoría preventiva y litigios.',
    shortDescription: 'Abogados especialistas en civil, laboral, comercial, familia y minero. Asesoría integral.',
    address: 'Croacia 0567, Piso 3, Punta Arenas',
    neighborhood: 'Centro',
    phone: '+56 61 226 7788',
    whatsapp: '+56988887777',
    email: 'contacto@estudiojuridicoaustral.cl',
    website: 'https://estudiojuridicoaustral.cl',
    instagram: '@estudiojuridicoaustral',
    facebook: 'EstudioJuridicoAustral',
    hours: {
      monday: { open: '09:00', close: '18:00', closed: false },
      tuesday: { open: '09:00', close: '18:00', closed: false },
      wednesday: { open: '09:00', close: '18:00', closed: false },
      thursday: { open: '09:00', close: '18:00', closed: false },
      friday: { open: '09:00', close: '17:00', closed: false },
      saturday: { open: '00:00', close: '00:00', closed: true },
      sunday: { open: '00:00', close: '00:00', closed: true },
    },
    images: [
      'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800',
    ],
    featured: false,
    verified: true,
    rating: 4.7,
    reviewCount: 87,
    priceRange: 3,
    tags: ['derecho civil', 'laboral', 'comercial', 'familia', 'minero', 'litigios', 'asesoría preventiva'],
    coordinates: { lat: -53.1615, lng: -70.9092 },
    services: ['Primera consulta gratuita', 'Asesoría online', 'Tramitación judicial', 'Contratos', 'Herencias', 'Defensa laboral'],
    paymentMethods: ['Efectivo', 'Débito', 'Crédito', 'Transferencia', 'Honorarios por etapa'],
    createdAt: '2019-07-01T09:00:00Z',
    updatedAt: '2024-10-01T12:00:00Z',
  },
  {
    id: 'com-009',
    name: 'Café con Leche',
    slug: 'cafe-con-leche',
    categoryId: 'gastronomia',
    subcategory: 'Cafetería',
    description: 'Cafetería de especialidad con granos de origen tostados localmente. Desayunos completos, brunch los fines de semana, sándwiches artesanales, pastelería casera y opciones veganas/sin gluten. Ambiente tranquilo para trabajar o reunirse.',
    shortDescription: 'Café de especialidad tostado local. Brunch, sándwiches artesanales y pastelería casera.',
    address: 'Magallanes 0987, Punta Arenas',
    neighborhood: 'Barrio Croata',
    phone: '+56 61 227 8899',
    whatsapp: '+56999998888',
    email: 'hola@cafeconleche.cl',
    website: 'https://cafeconleche.cl',
    instagram: '@cafeconlechepa',
    facebook: 'CafeConLechePA',
    hours: {
      monday: { open: '08:00', close: '20:00', closed: false },
      tuesday: { open: '08:00', close: '20:00', closed: false },
      wednesday: { open: '08:00', close: '20:00', closed: false },
      thursday: { open: '08:00', close: '20:00', closed: false },
      friday: { open: '08:00', close: '21:00', closed: false },
      saturday: { open: '09:00', close: '21:00', closed: false },
      sunday: { open: '09:00', close: '19:00', closed: false },
    },
    images: [
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800',
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800',
    ],
    featured: true,
    verified: true,
    rating: 4.8,
    reviewCount: 423,
    priceRange: 2,
    tags: ['café especialidad', 'brunch', 'vegano', 'sin gluten', 'tostado local', 'wifi', 'pet friendly'],
    coordinates: { lat: -53.1642, lng: -70.9123 },
    services: ['WiFi gratis', 'Enchufes para laptop', 'Pet friendly terraza', 'Pedidos para llevar', 'Catering eventos'],
    paymentMethods: ['Efectivo', 'Débito', 'Crédito', 'Transferencia'],
    createdAt: '2023-04-10T10:00:00Z',
    updatedAt: '2024-11-25T14:00:00Z',
  },
  {
    id: 'com-010',
    name: 'Hostal Patagonia Sur',
    slug: 'hostal-patagonia-sur',
    categoryId: 'alojamiento',
    subcategory: 'Hostal',
    description: 'Hostal familiar con habitaciones privadas y compartidas. Cocina equipada, living con chimenea, patio trasero y excelente ubicación a 3 cuadras de la costanera. Ideal para mochileros y viajeros que buscan calidez y buena onda.',
    shortDescription: 'Hostal familiar con chimenea, cocina equipada y patio. A 3 cuadras de la costanera.',
    address: 'Errázuriz 0432, Punta Arenas',
    neighborhood: 'Costanera',
    phone: '+56 61 228 9900',
    whatsapp: '+56911110000',
    email: 'reservas@hostalpatagoniasur.cl',
    website: 'https://hostalpatagoniasur.cl',
    instagram: '@hostalpatagoniasur',
    facebook: 'HostalPatagoniaSur',
    hours: {
      monday: { open: '00:00', close: '23:59', closed: false, note: 'Check-in 14:00 / Check-out 11:00' },
      tuesday: { open: '00:00', close: '23:59', closed: false, note: 'Check-in 14:00 / Check-out 11:00' },
      wednesday: { open: '00:00', close: '23:59', closed: false, note: 'Check-in 14:00 / Check-out 11:00' },
      thursday: { open: '00:00', close: '23:59', closed: false, note: 'Check-in 14:00 / Check-out 11:00' },
      friday: { open: '00:00', close: '23:59', closed: false, note: 'Check-in 14:00 / Check-out 11:00' },
      saturday: { open: '00:00', close: '23:59', closed: false, note: 'Check-in 14:00 / Check-out 11:00' },
      sunday: { open: '00:00', close: '23:59', closed: false, note: 'Check-in 14:00 / Check-out 11:00' },
    },
    images: [
      'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800',
    ],
    featured: false,
    verified: true,
    rating: 4.5,
    reviewCount: 312,
    priceRange: 1,
    tags: ['hostal', 'mochilero', 'chimenea', 'cocina compartida', 'patio', 'costanera', 'económico'],
    coordinates: { lat: -53.1651, lng: -70.9145 },
    services: ['WiFi gratis', 'Cocina equipada', 'Lavandería', 'Lockers', 'Mapas gratis', 'Reservas tours'],
    paymentMethods: ['Efectivo', 'Débito', 'Crédito', 'Transferencia'],
    createdAt: '2020-12-01T10:00:00Z',
    updatedAt: '2024-11-05T11:00:00Z',
  },
  {
    id: 'com-011',
    name: 'Navegación Austral',
    slug: 'navegacion-austral',
    categoryId: 'turismo',
    subcategory: 'Navegación y cruceros',
    description: 'Empresa de navegación turística por el Estrecho de Magallanes. Cruceros de 1 día a Isla Magdalena (pingüinos), Bahía Inútil (pingüinos rey), Glaciar El Brujo y avistamiento de ballenas. Embarcaciones modernas con capacidad para 80-120 pasajeros.',
    shortDescription: 'Cruceros a Isla Magdalena, Bahía Inútil y glaciares. Avistamiento de ballenas y pingüinos.',
    address: 'Muelle Prat, Punta Arenas',
    neighborhood: 'Costanera',
    phone: '+56 61 229 1122',
    whatsapp: '+56922221111',
    email: 'reservas@navegacionaustral.cl',
    website: 'https://navegacionaustral.cl',
    instagram: '@navegacionaustral',
    facebook: 'NavegacionAustral',
    hours: {
      monday: { open: '07:00', close: '19:00', closed: false },
      tuesday: { open: '07:00', close: '19:00', closed: false },
      wednesday: { open: '07:00', close: '19:00', closed: false },
      thursday: { open: '07:00', close: '19:00', closed: false },
      friday: { open: '07:00', close: '19:00', closed: false },
      saturday: { open: '07:00', close: '19:00', closed: false },
      sunday: { open: '07:00', close: '19:00', closed: false },
    },
    images: [
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800',
      'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800',
    ],
    featured: true,
    verified: true,
    rating: 4.8,
    reviewCount: 678,
    priceRange: 3,
    tags: ['navegación', 'pingüinos', 'ballenas', 'glaciares', 'isla magdalena', 'bahía inútil', 'crucero día'],
    coordinates: { lat: -53.1622, lng: -70.9156 },
    services: ['Almuerzo incluido', 'Guías naturalistas', 'Charla educativa', 'Fotografía profesional', 'Traslados hotel-muelle'],
    paymentMethods: ['Efectivo', 'Débito', 'Crédito', 'Transferencia', 'Reserva online'],
    createdAt: '2018-10-15T08:00:00Z',
    updatedAt: '2024-11-20T10:00:00Z',
  },
  {
    id: 'com-012',
    name: 'Zona Franca Punta Arenas - Módulo Central',
    slug: 'zona-franca-modulo-central',
    categoryId: 'comercio',
    subcategory: 'Centro comercial libre de impuestos',
    description: 'Principal centro comercial libre de impuestos de la Patagonia. Más de 150 locales: electrónica, perfumería, ropa, juguetes, licores, chocolates, artículos para el hogar y souvenirs. Estacionamiento gratuito y patio de comidas.',
    shortDescription: '150+ locales libre de impuestos: electrónica, perfumería, ropa, licores, chocolates.',
    address: 'Av. Bulnes 0455, Punta Arenas',
    neighborhood: 'Zona Franca',
    phone: '+56 61 230 2233',
    whatsapp: '+56933334444',
    email: 'info@zonafranca.cl',
    website: 'https://zonafranca.cl',
    instagram: '@zonafranca_pa',
    facebook: 'ZonaFrancaPuntaArenas',
    hours: {
      monday: { open: '10:00', close: '20:00', closed: false },
      tuesday: { open: '10:00', close: '20:00', closed: false },
      wednesday: { open: '10:00', close: '20:00', closed: false },
      thursday: { open: '10:00', close: '20:00', closed: false },
      friday: { open: '10:00', close: '21:00', closed: false },
      saturday: { open: '10:00', close: '21:00', closed: false },
      sunday: { open: '11:00', close: '19:00', closed: false },
    },
    images: [
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800',
      'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800',
    ],
    featured: true,
    verified: true,
    rating: 4.4,
    reviewCount: 2156,
    priceRange: 2,
    tags: ['libre impuestos', 'electrónica', 'perfumería', 'ropa', 'licores', 'chocolates', 'estacionamiento gratis'],
    coordinates: { lat: -53.1402, lng: -70.8956 },
    services: ['Estacionamiento gratis', 'Patio de comidas', 'Cambio de moneda', 'Tax free', 'Lockers', 'WiFi zona común'],
    paymentMethods: ['Efectivo', 'Débito', 'Crédito', 'Transferencia', 'Dólares', 'Pesos argentinos'],
    createdAt: '1995-01-01T00:00:00Z',
    updatedAt: '2024-11-01T09:00:00Z',
  },
];

export function getComercioById(id: string): Comercio | undefined {
  return comercios.find(c => c.id === id);
}

export function getComercioBySlug(slug: string): Comercio | undefined {
  return comercios.find(c => c.slug === slug);
}

export function getComerciosByCategory(categoryId: string): Comercio[] {
  return comercios.filter(c => c.categoryId === categoryId);
}

export function getFeaturedComercios(limit?: number): Comercio[] {
  const featured = comercios.filter(c => c.featured).sort((a, b) => b.rating - a.rating);
  return limit ? featured.slice(0, limit) : featured;
}

export function searchComercios(query: string, categoryId?: string): Comercio[] {
  const normalizedQuery = query.toLowerCase().trim();
  return comercios.filter(c => {
    const matchesQuery = !normalizedQuery ||
      c.name.toLowerCase().includes(normalizedQuery) ||
      c.shortDescription.toLowerCase().includes(normalizedQuery) ||
      c.description.toLowerCase().includes(normalizedQuery) ||
      c.tags.some(t => t.toLowerCase().includes(normalizedQuery)) ||
      c.keywords?.some(k => k.toLowerCase().includes(normalizedQuery));
    const matchesCategory = !categoryId || c.categoryId === categoryId;
    return matchesQuery && matchesCategory;
  });
}

export function getAllComercios(): Comercio[] {
  return comercios;
}

export function getComerciosCountByCategory(): Record<string, number> {
  const counts: Record<string, number> = {};
  comercios.forEach(c => {
    counts[c.categoryId] = (counts[c.categoryId] || 0) + 1;
  });
  return counts;
}