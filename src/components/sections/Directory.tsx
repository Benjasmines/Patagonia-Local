'use client';

import { useState, useMemo, useCallback } from 'react';
import { MapPin, Clock, Phone, MessageCircle, Navigation, Star, Award, CheckCircle, Heart, Truck, Wifi, CreditCard } from 'lucide-react';
import { cn, scrollToElement, getStarsArray, getWhatsAppLink, getPhoneLink, getGoogleMapsLink, formatPhone } from '@/utils/helpers';
import { categories, getCategoryById } from '@/data/categories';
import { comercios, getFeaturedComercios, searchComercios } from '@/data/comercios';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';

const categoryTabs = ['todas', ...categories.map(c => c.id)];

export function Directory() {
  const [activeCategory, setActiveCategory] = useState<'todas' | string>('todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedComercio, setSelectedComercio] = useState<typeof comercios[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredComercios = useMemo(() => {
    let result = activeCategory === 'todas' 
      ? getFeaturedComercios(12)
      : comercios.filter(c => c.categoryId === activeCategory && c.featured);
    
    if (searchQuery.trim()) {
      result = searchComercios(searchQuery, activeCategory === 'todas' ? undefined : activeCategory);
    }
    
    return result;
  }, [activeCategory, searchQuery]);

  const handleComercioClick = useCallback((comercio: typeof comercios[0]) => {
    setSelectedComercio(comercio);
    setIsModalOpen(true);
  }, []);

  const getCategoryInfo = (categoryId: string) => {
    const cat = getCategoryById(categoryId);
    return cat ? { name: cat.name, color: cat.color, bgColor: cat.bgColor } : { name: categoryId, color: '#64748b', bgColor: '#F1F5F9' };
  };

  return (
    <section id="directorio" className="section" aria-labelledby="directorio-title">
      <div className="container-custom">
        <header className="section-header">
          <h2 id="directorio-title" className="section-title">Directorio comercial destacado</h2>
          <p className="section-subtitle">
            {filteredComercios.length} comercios verificados y calificados por la comunidad.
            Filtra por categoría o usa el buscador para encontrar lo que necesitas.
          </p>
        </header>

        <div className="mb-8 flex flex-col md:flex-row gap-4">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-light" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filtrar resultados... (nombre, rubro, tags)"
                className="w-full px-4 py-3 pl-12 rounded-xl border border-surface-border bg-surface-default text-text-default placeholder-text-light focus:outline-none focus:ring-2 focus:ring-accent-turquoise/20 focus:border-accent-turquoise"
                aria-label="Filtrar comercios mostrados"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar por categoría">
            {categoryTabs.map((catId) => {
              const isActive = activeCategory === catId;
              const catInfo = catId === 'todas' ? { name: 'Todas', color: '#0F2942', bgColor: '#EFF6FF' } : getCategoryInfo(catId);
              const count = catId === 'todas' ? filteredComercios.length : comercios.filter(c => c.categoryId === catId && c.featured).length;
              
              return (
                <button
                  key={catId}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${catId}`}
                  id={`tab-${catId}`}
                  onClick={() => { setActiveCategory(catId); setSearchQuery(''); }}
                  className={cn(
                    'inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-turquoise',
                    isActive
                      ? `bg-[${catInfo.color}] text-white shadow-card-hover`
                      : `bg-[${catInfo.bgColor}] text-[${catInfo.color}] hover:bg-[${catInfo.bgColor}]/80`
                  )}
                  style={{ backgroundColor: isActive ? catInfo.color : catInfo.bgColor, color: isActive ? 'white' : catInfo.color }}
                >
                  {catInfo.name}
                  <span className={cn('px-2 py-0.5 rounded-full text-xs font-semibold', isActive ? 'bg-white/20' : 'bg-white/50')}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          id="panel-todas"
          role="tabpanel"
          aria-labelledby="tab-todas"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredComercios.map((comercio, index) => (
            <ComercioCard
              key={comercio.id}
              comercio={comercio}
              index={index}
              onClick={handleComercioClick}
            />
          ))}
        </div>

        {filteredComercios.length === 0 && (
          <div className="text-center py-16">
            <svg className="w-16 h-16 mx-auto text-text-light mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-xl font-semibold text-text-default mb-2">No se encontraron comercios</h3>
            <p className="text-text-muted mb-6">Intenta con otros términos de búsqueda o selecciona otra categoría.</p>
            <Button variant="outline" onClick={() => { setSearchQuery(''); setActiveCategory('todas'); }}>
              Limpiar filtros
            </Button>
          </div>
        )}

        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" onClick={() => scrollToElement('anunciate')} className="inline-flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            ¿Quieres aparecer aquí? Publica tu negocio gratis
          </Button>
        </div>
      </div>

      <ComercioModal
        comercio={selectedComercio}
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setSelectedComercio(null); }}
      />
    </section>
  );
}

interface ComercioCardProps {
  comercio: typeof comercios[0];
  index: number;
  onClick: (comercio: typeof comercios[0]) => void;
}

function ComercioCard({ comercio, index, onClick }: ComercioCardProps) {
  const catInfo = getCategoryById(comercio.categoryId);
  const stars = getStarsArray(comercio.rating);
  const isOpen = comercio.hours ? !Object.values(comercio.hours).some(h => h.closed) : false;

  return (
    <Card
      variant="interactive"
      padding="none"
      className="h-full flex flex-col"
      onClick={() => onClick(comercio)}
      onKeyDown={(e) => e.key === 'Enter' && onClick(comercio)}
      tabIndex={0}
      role="button"
      aria-label={`Ver ficha de ${comercio.name}, ${comercio.shortDescription}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={comercio.images[0]}
          alt={`${comercio.name} - ${comercio.subcategory}`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 right-3 flex flex-wrap gap-2">
          <Badge variant="primary" className="text-xs" style={{ backgroundColor: catInfo?.bgColor, color: catInfo?.color }}>
            {catInfo?.name}
          </Badge>
          {comercio.featured && (
            <Badge variant="featured" className="text-xs">
              <Award className="w-3 h-3 mr-1" aria-hidden="true" />
              Destacado
            </Badge>
          )}
          {comercio.verified && (
            <Badge variant="success" className="text-xs" dot>
              Verificado
            </Badge>
          )}
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex justify-between">
          <div className="flex items-center gap-1 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-xl shadow-card">
            <Star className="w-4 h-4 text-accent-amber fill-current" aria-hidden="true" />
            <span className="text-sm font-semibold text-text-default">{comercio.rating.toFixed(1)}</span>
            <span className="text-xs text-text-muted">({comercio.reviewCount})</span>
          </div>
          <div className="flex items-center gap-1 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-xl shadow-card">
            {isOpen ? (
              <>
                <span className="w-2 h-2 rounded-full bg-green-500" aria-hidden="true" />
                <span className="text-sm font-medium text-green-700">Abierto</span>
              </>
            ) : (
              <span className="text-sm font-medium text-text-muted">Cerrado</span>
            )}
          </div>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-lg font-semibold text-text-default mb-2 line-clamp-1 group-hover:text-primary-default transition-colors">
          {comercio.name}
        </h3>
        <p className="text-sm text-text-muted mb-3 line-clamp-2 flex-1">
          {comercio.shortDescription}
        </p>

        <div className="flex items-center gap-3 text-sm text-text-muted mb-4">
          <MapPin className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
          <span className="truncate">{comercio.address.split(',')[0]}</span>
          <span className="text-surface-border">·</span>
          <span className="font-medium">{comercio.neighborhood}</span>
        </div>

        <div className="flex flex-wrap gap-2 mt-auto pt-3 border-t border-surface-border">
          <a
            href={getPhoneLink(comercio.phone)}
            className="btn-ghost btn-sm flex-1 sm:flex-none justify-center gap-1.5 text-text-muted hover:text-green-600 hover:bg-green-50"
            aria-label={`Llamar a ${comercio.name}`}
            onClick={(e) => e.stopPropagation()}
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span className="hidden xs:inline">Llamar</span>
          </a>
          <a
            href={getWhatsAppLink(comercio.whatsapp, `Hola ${comercio.name}, vi su ficha en Patagonia Local`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost btn-sm flex-1 sm:flex-none justify-center gap-1.5 text-text-muted hover:text-green-600 hover:bg-green-50"
            aria-label={`WhatsApp a ${comercio.name}`}
            onClick={(e) => e.stopPropagation()}
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span className="hidden xs:inline">WhatsApp</span>
          </a>
          <a
            href={getGoogleMapsLink(comercio.coordinates.lat, comercio.coordinates.lng, comercio.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost btn-sm flex-1 sm:flex-none justify-center gap-1.5 text-text-muted hover:text-blue-600 hover:bg-blue-50"
            aria-label={`Ver en mapa ${comercio.name}`}
            onClick={(e) => e.stopPropagation()}
          >
            <Navigation className="w-4 h-4" aria-hidden="true" />
            <span className="hidden xs:inline">Mapa</span>
          </a>
        </div>
      </div>
    </Card>
  );
}

interface ComercioModalProps {
  comercio: typeof comercios[0] | null;
  isOpen: boolean;
  onClose: () => void;
}

function ComercioModal({ comercio, isOpen, onClose }: ComercioModalProps) {
  if (!comercio) return null;

  const catInfo = getCategoryById(comercio.categoryId);
  const stars = getStarsArray(comercio.rating);
  const todayHours = comercio.hours[['sunday','monday','tuesday','wednesday','thursday','friday','saturday'][new Date().getDay()]];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={comercio.name}
      size="lg"
      closeOnOverlayClick={true}
      closeOnEscape={true}
    >
      <div className="space-y-6">
        <div className="aspect-[16/9] rounded-xl overflow-hidden">
          <img
            src={comercio.images[0]}
            alt={comercio.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <Badge variant="primary" style={{ backgroundColor: catInfo?.bgColor, color: catInfo?.color }}>
                {catInfo?.name}
              </Badge>
              {comercio.featured && <Badge variant="featured">Destacado</Badge>}
              {comercio.verified && <Badge variant="success" dot>Verificado</Badge>}
            </div>
            <h3 className="text-2xl font-bold text-text-default mb-2">{comercio.name}</h3>
            <div className="flex items-center gap-4 text-sm text-text-muted mb-4">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-accent-amber fill-current" aria-hidden="true" />
                <span className="font-semibold">{comercio.rating.toFixed(1)}</span>
                <span className="text-text-muted">({comercio.reviewCount} reseñas)</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>{comercio.address}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className={cn(
              'w-3 h-3 rounded-full',
              todayHours && !todayHours.closed ? 'bg-green-500' : 'bg-red-500'
            )} aria-hidden="true" />
            <span className={cn(
              'text-sm font-medium',
              todayHours && !todayHours.closed ? 'text-green-700' : 'text-red-600'
            )}>
              {todayHours && !todayHours.closed ? `Abierto hasta ${todayHours.close}` : 'Cerrado'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="font-semibold text-text-default flex items-center gap-2">
              <Phone className="w-5 h-5 text-accent-turquoise" aria-hidden="true" />
              Contacto
            </h4>
            <div className="space-y-2">
              <a href={getPhoneLink(comercio.phone)} className="flex items-center gap-3 text-text-default hover:text-primary-default transition-colors">
                <Phone className="w-5 h-5 text-text-muted flex-shrink-0" aria-hidden="true" />
                <span>{formatPhone(comercio.phone)}</span>
              </a>
              <a href={getWhatsAppLink(comercio.whatsapp)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-text-default hover:text-primary-default transition-colors">
                <MessageCircle className="w-5 h-5 text-green-500 flex-shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              {comercio.email && (
                <a href={`mailto:${comercio.email}`} className="flex items-center gap-3 text-text-default hover:text-primary-default transition-colors">
                  <svg className="w-5 h-5 text-text-muted flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  <span>{comercio.email}</span>
                </a>
              )}
              {comercio.website && (
                <a href={comercio.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-text-default hover:text-primary-default transition-colors">
                  <svg className="w-5 h-5 text-text-muted flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
                  <span>Sitio web</span>
                </a>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-text-default flex items-center gap-2">
              <Clock className="w-5 h-5 text-accent-turquoise" aria-hidden="true" />
              Horarios
            </h4>
            <div className="space-y-1 bg-surface-muted rounded-xl p-4">
              {Object.entries(comercio.hours).map(([day, hours]) => (
                <div key={day} className="flex justify-between text-sm">
                  <span className="capitalize text-text-muted">{day}</span>
                  <span className="font-medium text-text-default">
                    {hours.closed ? 'Cerrado' : `${hours.open} - ${hours.close}`}
                    {hours.note && ` (${hours.note})`}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="font-semibold text-text-default flex items-center gap-2">
            <Truck className="w-5 h-5 text-accent-turquoise" aria-hidden="true" />
            Servicios y comodidades
          </h4>
          <div className="flex flex-wrap gap-2">
            {comercio.services.map((service) => (
              <Badge key={service} variant="outline" size="sm" dot>
                {service}
              </Badge>
            ))}
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-surface-border">
          <h4 className="font-semibold text-text-default flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-accent-turquoise" aria-hidden="true" />
            Métodos de pago
          </h4>
          <div className="flex flex-wrap gap-2">
            {comercio.paymentMethods.map((method) => (
              <Badge key={method} variant="outline" size="sm">
                {method}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-4 border-t border-surface-border">
          <a
            href={getPhoneLink(comercio.phone)}
            className="btn-primary flex-1 sm:flex-none justify-center"
            onClick={onClose}
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            Llamar ahora
          </a>
          <a
            href={getWhatsAppLink(comercio.whatsapp, `Hola ${comercio.name}, vi su ficha en Patagonia Local`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary flex-1 sm:flex-none justify-center"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            WhatsApp
          </a>
          <a
            href={getGoogleMapsLink(comercio.coordinates.lat, comercio.coordinates.lng, comercio.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline flex-1 sm:flex-none justify-center"
          >
            <Navigation className="w-4 h-4" aria-hidden="true" />
            Ver en mapa
          </a>
        </div>
      </div>
    </Modal>
  );
}