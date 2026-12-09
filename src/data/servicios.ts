export interface ServicioEmergencia {
  id: string;
  name: string;
  shortName: string;
  number: string;
  description: string;
  icon: string;
  color: string;
  available24h: boolean;
  category: 'emergencia' | 'utilidad' | 'transporte' | 'clima';
  details?: string;
}

export interface PasoFronterizo {
  id: string;
  name: string;
  country: string;
  status: 'abierto' | 'cerrado' | 'restringido';
  schedule: string;
  requirements: string[];
  coordinates: { lat: number; lng: number };
  distanceFromPA: string;
  contact: string;
}

export interface Transbordador {
  id: string;
  route: string;
  company: string;
  frequency: string;
  duration: string;
  contact: string;
  website: string;
  notes: string;
}

export interface ClimaWidget {
  location: string;
  temperature: number;
  condition: string;
  icon: string;
  wind: string;
  humidity: number;
  updatedAt: string;
  forecast: Array<{
    day: string;
    min: number;
    max: number;
    condition: string;
    icon: string;
  }>;
}

export const serviciosEmergencia: ServicioEmergencia[] = [
  {
    id: 'ambulancia',
    name: 'Ambulancia / SAMU',
    shortName: 'SAMU',
    number: '131',
    description: 'Servicio de Atención Médica de Urgencia. Emergencias médicas, accidentes, partos, intoxicaciones.',
    icon: 'ambulance',
    color: '#EF4444',
    available24h: true,
    category: 'emergencia',
    details: 'Gratuito. Funciona 24/7. Deriva a Hospital Clínico Magallanes o centros de urgencia según gravedad.',
  },
  {
    id: 'bomberos',
    name: 'Bomberos',
    shortName: 'Bomberos',
    number: '132',
    description: 'Emergencias de incendio, rescate vehicular, materiales peligrosos, inundaciones, rescate en altura.',
    icon: 'flame',
    color: '#EF4444',
    available24h: true,
    category: 'emergencia',
    details: 'Voluntarios. 5 compañías en Punta Arenas. Respuesta inmediata. No cobran por salidas.',
  },
  {
    id: 'carabineros',
    name: 'Carabineros de Chile',
    shortName: 'Carabineros',
    number: '133',
    description: 'Emergencias de seguridad ciudadana, accidentes de tránsito, delitos, violencia intrafamiliar, personas extraviadas.',
    icon: 'shield',
    color: '#3B82F6',
    available24h: true,
    category: 'emergencia',
    details: 'Comisarías: 1ra (Centro), 2da (Norte), 3ra (Sur), 4ta (Zona Franca). Denuncias también en 149 (Fono Denuncia Seguro).',
  },
  {
    id: 'rescate-maritimo',
    name: 'Rescate Marítimo / Armada',
    shortName: 'Armada',
    number: '137',
    description: 'Emergencias en el mar, naufragios, personas a la deriva, contaminación marítima, fiscalización pesquera.',
    icon: 'anchor',
    color: '#0284C7',
    available24h: true,
    category: 'emergencia',
    details: 'Gobernación Marítima de Punta Arenas. Canal 16 VHF. Coordina con lanchas de rescate y helicóptero naval.',
  },
  {
    id: 'pdi',
    name: 'Policía de Investigaciones (PDI)',
    shortName: 'PDI',
    number: '134',
    description: 'Denuncias por delitos complejos, fraudes, ciberdelitos, trata de personas, drogas, extranjería.',
    icon: 'search',
    color: '#6366F1',
    available24h: false,
    category: 'emergencia',
    details: 'Complejo Policial Punta Arenas. Horario atención público: Lun-Vie 08:30-14:00. Emergencias 24h al 134.',
  },
  {
    id: 'salud-responde',
    name: 'Salud Responde',
    shortName: 'Salud Responde',
    number: '600 360 7777',
    description: 'Orientación médica telefónica, información de recetas, certificados, licencias, turnos farmacias.',
    icon: 'phone',
    color: '#10B981',
    available24h: true,
    category: 'utilidad',
    details: 'Gratuito desde red fija y móvil. Atención de enfermeras y médicos. Deriva a urgencia si corresponde.',
  },
  {
    id: 'enel',
    name: 'Enel Distribución (Cortes de luz)',
    shortName: 'Enel',
    number: '600 600 9000',
    description: 'Reporte de cortes de suministro eléctrico, emergencias eléctricas, alumbrado público.',
    icon: 'zap',
    color: '#F59E0B',
    available24h: true,
    category: 'utilidad',
    details: 'App "Enel Clientes" para reportar y ver estado. Twitter @EnelClientesCl para info masiva.',
  },
  {
    id: 'aguas-magallanes',
    name: 'Aguas Magallanes (Cortes de agua)',
    shortName: 'Aguas Magallanes',
    number: '600 400 5000',
    description: 'Reporte de cortes de agua potable, fugas, calidad de agua, alcantarillado.',
    icon: 'droplets',
    color: '#0284C7',
    available24h: true,
    category: 'utilidad',
    details: 'App "Aguas Magallanes Clientes". Twitter @AguasMagallanes para avisos programados.',
  },
  {
    id: 'municipalidad',
    name: 'Municipalidad de Punta Arenas',
    shortName: 'Muni PA',
    number: '+56 61 222 3344',
    description: 'Información ciudadana, permisos, patentes, aseo, ornato, tránsito, turismo, emergencias comunales.',
    icon: 'building',
    color: '#0F2942',
    available24h: false,
    category: 'utilidad',
    details: 'Horario: Lun-Vie 08:30-14:00. Web: puntaarenas.cl. App "Mi Muni PA". Emergencias comunales 24h.',
  },
];

export const pasosFronterizos: PasoFronterizo[] = [
  {
    id: 'monte-aguila',
    name: 'Monte Aymond / Paso Integración Austral',
    country: 'Argentina',
    status: 'abierto',
    schedule: 'Verano: 08:00-20:00 | Invierno: 09:00-19:00 (sujeto a clima)',
    requirements: [
      'DNI / Pasaporte vigente',
      'Permiso de circulación (si vehicularizado)',
      'Seguro obligatorio SOAP (Chile) / Seguro carta verde (Argentina)',
      'Revisión técnica al día',
      'Cédula verde/azul del vehículo',
      'Menores: autorización notarial si viajan solos o con un progenitor',
    ],
    coordinates: { lat: -52.3667, lng: -69.5833 },
    distanceFromPA: '195 km (2h 30min aprox.)',
    contact: 'Complejo Fronterizo Monte Aymond: +56 61 234 5678 / Gendarmería: +54 2964 432100',
  },
  {
    id: 'san-sebastian',
    name: 'San Sebastián / Paso Bella Vista',
    country: 'Argentina',
    status: 'abierto',
    schedule: 'Verano: 08:00-20:00 | Invierno: 09:00-19:00 (cierra por nieve)',
    requirements: [
      'Mismos requisitos que Monte Aymond',
      'Ruta de ripio: neumáticos aptos y cadenas en invierno',
      'Combustible lleno (no hay estaciones en 150 km)',
    ],
    coordinates: { lat: -53.3667, lng: -68.7500 },
    distanceFromPA: '280 km (4h aprox., ripio)',
    contact: 'Complejo Fronterizo San Sebastián: +56 61 234 5679',
  },
  {
    id: 'puerto-natales',
    name: 'Puerto Natales (Marítimo - Transbordador)',
    country: 'Chile (conectividad interna)',
    status: 'abierto',
    schedule: 'Ver transbordadores',
    requirements: [
      'Reserva anticipada obligatoria (especialmente verano)',
      'Llegada 1h antes para vehículos',
      'Documentación vehículo y personas',
    ],
    coordinates: { lat: -51.7333, lng: -72.5000 },
    distanceFromPA: '3h 30min navegación / 240 km por tierra (Argentina)',
    contact: 'TABSA: +56 61 222 3344 / Austral Broom: +56 61 224 5678',
  },
];

export const transbordadores: Transbordador[] = [
  {
    id: 'tabsa',
    route: 'Punta Arenas ↔ Puerto Natales',
    company: 'TABSA (Transportes Aéreos y Marítimos)',
    frequency: 'Verano: 3-4 salidas/semana | Invierno: 1-2 salidas/semana',
    duration: '3h 30min - 4h (según clima y mareas)',
    contact: '+56 61 222 3344 / reservas@tabsa.cl',
    website: 'https://tabsa.cl',
    notes: 'Reserva obligatoria online o teléfono. Vehículos: llegar 90 min antes. Incluye almuerzo. Sujeto a condiciones climáticas.',
  },
  {
    id: 'austral-broom',
    route: 'Punta Arenas ↔ Porvenir (Tierra del Fuego)',
    company: 'Austral Broom / Transbordadora Austral Broom',
    frequency: 'Diario: 2-3 salidas (ida y vuelta)',
    duration: '2h 15min (Estrecho de Magallanes)',
    contact: '+56 61 224 5678 / info@australbroom.cl',
    website: 'https://australbroom.cl',
    notes: 'Principal conexión vehicular a Tierra del Fuego. Vehículos: reserva anticipada. Pasajeros a pie: cupo amplio. Terminal: Muelle Prat.',
  },
  {
    id: 'yagan',
    route: 'Punta Arenas ↔ Puerto Williams (Isla Navarino)',
    company: 'Transbordadora Yagán / Armada de Chile',
    frequency: 'Semanal (sujeto a reprogramación)',
    duration: '30-36h (vía Canal Beagle y Cabo de Hornos)',
    contact: '+56 61 224 5679 / transbordador@armada.cl',
    website: 'https://armada.cl/transbordador-yagan',
    notes: 'Servicio de conectividad extrema. Camarotes y asientos. Llevar provisiones. Sujeto a condiciones del Cabo de Hornos.',
  },
];

export const climaInicial: ClimaWidget = {
  location: 'Punta Arenas, Chile',
  temperature: 8,
  condition: 'Parcialmente nublado',
  icon: 'cloud-sun',
  wind: 'SW 25 km/h',
  humidity: 72,
  updatedAt: '2024-12-09T00:00:00.000Z',
  forecast: [
    { day: 'Hoy', min: 4, max: 10, condition: 'Parcialmente nublado', icon: 'cloud-sun' },
    { day: 'Mañana', min: 3, max: 9, condition: 'Lluvias dispersas', icon: 'cloud-rain' },
    { day: 'Pasado', min: 2, max: 8, condition: 'Nublado', icon: 'cloud' },
    { day: 'En 3 días', min: 1, max: 7, condition: 'Nevadas leves', icon: 'cloud-snow' },
    { day: 'En 4 días', min: 0, max: 6, condition: 'Despejado', icon: 'sun' },
  ],
};

export function getEmergenciaById(id: string): ServicioEmergencia | undefined {
  return serviciosEmergencia.find(s => s.id === id);
}

export function getEmergenciasByCategory(category: ServicioEmergencia['category']): ServicioEmergencia[] {
  return serviciosEmergencia.filter(s => s.category === category);
}

export function getAllEmergencias(): ServicioEmergencia[] {
  return serviciosEmergencia;
}

export function getPasoFronterizoById(id: string): PasoFronterizo | undefined {
  return pasosFronterizos.find(p => p.id === id);
}

export function getAllPasosFronterizos(): PasoFronterizo[] {
  return pasosFronterizos;
}

export function getTransbordadorById(id: string): Transbordador | undefined {
  return transbordadores.find(t => t.id === id);
}

export function getAllTransbordadores(): Transbordador[] {
  return transbordadores;
}