export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
  color: string;
  bgColor: string;
  count: number;
  featured: boolean;
  keywords: string[];
}

export const categories: Category[] = [
  {
    id: 'gastronomia',
    name: 'Gastronomía y Cafés',
    icon: 'utensils',
    description: 'Restaurantes, cafés, bares y food trucks',
    color: '#EF4444',
    bgColor: '#FEF2F2',
    count: 47,
    featured: true,
    keywords: ['restaurante', 'café', 'bar', 'comida', 'cena', 'almuerzo', 'desayuno', 'pizza', 'hamburguesa', 'mariscos', 'centolla', 'cordero'],
  },
  {
    id: 'alojamiento',
    name: 'Alojamiento y Hotelería',
    icon: 'bed',
    description: 'Hoteles, hostales, cabañas y departamentos',
    color: '#3B82F6',
    bgColor: '#EFF6FF',
    count: 32,
    featured: true,
    keywords: ['hotel', 'hostal', 'cabaña', 'departamento', 'hostel', 'alojamiento', 'hospedaje', 'reserva', 'booking'],
  },
  {
    id: 'turismo',
    name: 'Turismo y Excursiones',
    icon: 'compass',
    description: 'Tours, excursiones, agencias y guías',
    color: '#10B981',
    bgColor: '#ECFDF5',
    count: 28,
    featured: true,
    keywords: ['tour', 'excursión', 'agencia', 'guía', 'pinguinos', 'glaciar', 'torres', 'paine', 'navegación', 'trekking'],
  },
  {
    id: 'comercio',
    name: 'Comercio y Tiendas Locales',
    icon: 'shopping-bag',
    description: 'Artesanía, souvenirs, ropa, librerías y más',
    color: '#8B5CF6',
    bgColor: '#F5F3FF',
    count: 41,
    featured: true,
    keywords: ['artesanía', 'souvenir', 'ropa', 'librería', 'regalos', 'zona franca', 'libre', 'impuestos', 'shopping'],
  },
  {
    id: 'salud',
    name: 'Salud y Bienestar',
    icon: 'heart-pulse',
    description: 'Farmacias, clínicas, kinesiólogos, gimnasios',
    color: '#EC4899',
    bgColor: '#FDF2F8',
    count: 23,
    featured: false,
    keywords: ['farmacia', 'turno', 'clínica', 'kinesiólogo', 'gimnasio', 'médico', 'dentista', 'óptica', 'laboratorio'],
  },
  {
    id: 'automotriz',
    name: 'Automotriz y Servicios Técnicos',
    icon: 'wrench',
    description: 'Talleres, gomerías, lavado, repuestos',
    color: '#F97316',
    bgColor: '#FFF7ED',
    count: 19,
    featured: false,
    keywords: ['taller', 'gomería', 'lavado', 'repuestos', 'mecánico', 'neumáticos', 'alineación', 'frenos', 'aceite'],
  },
  {
    id: 'construccion',
    name: 'Construcción y Hogar',
    icon: 'hammer',
    description: 'Ferreterías, electricistas, plomeros, pintores',
    color: '#6366F1',
    bgColor: '#EEF2FF',
    count: 15,
    featured: false,
    keywords: ['ferretería', 'electricista', 'plomero', 'pintor', 'cerrajero', 'vidriería', 'gasfiter', 'construcción', 'remodelación'],
  },
  {
    id: 'profesionales',
    name: 'Profesionales y Empresas',
    icon: 'briefcase',
    description: 'Abogados, contadores, arquitectos, marketing',
    color: '#0891B2',
    bgColor: '#F0FDFA',
    count: 22,
    featured: false,
    keywords: ['abogado', 'contador', 'arquitecto', 'ingeniero', 'marketing', 'diseño', 'consultoría', 'notaría', 'trámites'],
  },
];

export function getCategoryById(id: string): Category | undefined {
  return categories.find(c => c.id === id);
}

export function getFeaturedCategories(): Category[] {
  return categories.filter(c => c.featured);
}

export function getAllCategoryIds(): string[] {
  return categories.map(c => c.id);
}