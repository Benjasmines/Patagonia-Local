import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPhone(phone: string): string {
  return phone.replace(/(\+56\s?)?(\d{1,2})\s?(\d{4})\s?(\d{4})/, '+56 $2 $3 $4');
}

export function getWhatsAppLink(phone: string, message?: string): string {
  const cleanPhone = phone.replace(/\D/g, '');
  const baseUrl = `https://wa.me/${cleanPhone}`;
  if (message) {
    return `${baseUrl}?text=${encodeURIComponent(message)}`;
  }
  return baseUrl;
}

export function getPhoneLink(phone: string): string {
  return `tel:${phone.replace(/\D/g, '')}`;
}

export function getGoogleMapsLink(lat: number, lng: number, label?: string): string {
  const baseUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
  if (label) {
    return `${baseUrl}&query_place_id=${encodeURIComponent(label)}`;
  }
  return baseUrl;
}

export function getAppleMapsLink(lat: number, lng: number, label?: string): string {
  const baseUrl = `https://maps.apple.com/?ll=${lat},${lng}`;
  if (label) {
    return `${baseUrl}&q=${encodeURIComponent(label)}`;
  }
  return baseUrl;
}

export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
}

export function getCurrentHour(referenceDate: Date = new Date()): number {
  return referenceDate.getHours();
}

export function isBusinessOpen(
  hours: Record<string, { open: string; close: string; closed: boolean }>,
  referenceDate: Date = new Date()
): boolean {
  const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const today = days[referenceDate.getDay()];
  const todayHours = hours[today];
  
  if (!todayHours || todayHours.closed) return false;
  
  const currentMinutes = referenceDate.getHours() * 60 + referenceDate.getMinutes();
  
  const [openHour, openMin] = todayHours.open.split(':').map(Number);
  const [closeHour, closeMin] = todayHours.close.split(':').map(Number);
  
  const openMinutes = openHour * 60 + openMin;
  const closeMinutes = closeHour * 60 + closeMin;
  
  if (closeMinutes < openMinutes) {
    return currentMinutes >= openMinutes || currentMinutes <= closeMinutes;
  }
  
  return currentMinutes >= openMinutes && currentMinutes <= closeMinutes;
}

export function getOpenStatus(
  hours: Record<string, { open: string; close: string; closed: boolean }>,
  referenceDate: Date = new Date()
): {
  isOpen: boolean;
  message: string;
  nextChange: string;
} {
  const isOpen = isBusinessOpen(hours, referenceDate);
  const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const dayNames = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const today = referenceDate.getDay();
  
  if (isOpen) {
    const todayHours = hours[days[today]];
    const [closeHour, closeMin] = todayHours.close.split(':').map(Number);
    const closeTime = `${closeHour.toString().padStart(2, '0')}:${closeMin.toString().padStart(2, '0')}`;
    return {
      isOpen: true,
      message: `Abierto hasta las ${closeTime}`,
      nextChange: `Cierra a las ${closeTime}`,
    };
  } else {
    for (let i = 1; i <= 7; i++) {
      const nextDay = (today + i) % 7;
      const nextDayHours = hours[days[nextDay]];
      if (nextDayHours && !nextDayHours.closed) {
        const [openHour, openMin] = nextDayHours.open.split(':').map(Number);
        const openTime = `${openHour.toString().padStart(2, '0')}:${openMin.toString().padStart(2, '0')}`;
        const dayName = i === 1 ? 'Mañana' : dayNames[nextDay];
        return {
          isOpen: false,
          message: `Cerrado · Abre ${dayName} a las ${openTime}`,
          nextChange: `Abre ${dayName} ${openTime}`,
        };
      }
    }
    return {
      isOpen: false,
      message: 'Cerrado temporalmente',
      nextChange: 'Sin horario definido',
    };
  }
}

export function generateSchemaOrgLocalBusiness(comercio: any) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `https://todopuntaarenas.cl/directorio/${comercio.slug}#business`,
    name: comercio.name,
    description: comercio.description,
    url: `https://todopuntaarenas.cl/directorio/${comercio.slug}`,
    telephone: comercio.phone,
    email: comercio.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: comercio.address.split(',')[0],
      addressLocality: 'Punta Arenas',
      addressRegion: 'Magallanes y la Antártica Chilena',
      addressCountry: 'CL',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: comercio.coordinates.lat,
      longitude: comercio.coordinates.lng,
    },
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Monday', opens: '12:00', closes: '23:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Tuesday', opens: '12:00', closes: '23:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Wednesday', opens: '12:00', closes: '23:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Thursday', opens: '12:00', closes: '23:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Friday', opens: '12:00', closes: '00:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '13:00', closes: '00:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '13:00', closes: '22:00' },
    ],
    priceRange: '$'.repeat(comercio.priceRange),
    image: comercio.images[0],
    sameAs: [
      comercio.website,
      comercio.instagram ? `https://instagram.com/${comercio.instagram.replace('@', '')}` : null,
      comercio.facebook ? `https://facebook.com/${comercio.facebook}` : null,
    ].filter(Boolean),
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: comercio.rating,
      reviewCount: comercio.reviewCount,
    },
  };
}

export function generateSchemaOrgWebSite() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Patagonia Local',
    url: 'https://patagonalocal.cl',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://patagonalocal.cl/#directorio?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function generateSchemaOrgItemList(comercios: any[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: comercios.map((comercio, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'LocalBusiness',
        '@id': `https://todopuntaarenas.cl/directorio/${comercio.slug}#business`,
        name: comercio.name,
        url: `https://todopuntaarenas.cl/directorio/${comercio.slug}`,
        image: comercio.images[0],
        address: {
          '@type': 'PostalAddress',
          streetAddress: comercio.address.split(',')[0],
          addressLocality: 'Punta Arenas',
          addressRegion: 'Magallanes y la Antártica Chilena',
          addressCountry: 'CL',
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: comercio.rating,
          reviewCount: comercio.reviewCount,
        },
      },
    })),
  };
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null;
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

export function formatRating(rating: number): string {
  return rating.toFixed(1);
}

export function getStarsArray(rating: number): ('full' | 'half' | 'empty')[] {
  const stars: ('full' | 'half' | 'empty')[] = [];
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  
  for (let i = 0; i < fullStars; i++) stars.push('full');
  if (hasHalf) stars.push('half');
  while (stars.length < 5) stars.push('empty');
  
  return stars;
}

export function scrollToElement(elementId: string, offset: number = 80): void {
  const element = document.getElementById(elementId);
  if (element) {
    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
    window.scrollTo({
      top: elementPosition - offset,
      behavior: 'smooth',
    });
  }
}

export function getCurrentYear(): number {
  return new Date().getFullYear();
}