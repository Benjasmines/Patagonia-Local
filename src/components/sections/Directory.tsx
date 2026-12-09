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
import { ClientOnly } from '@/components/ui/ClientOnly';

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
    return cat ? { name: cat.name, color: cat.color, bgColor: cat.bgColor } : { name: categoryId, color: '#666666', bgColor: '#F0F0F0' };
  };

  return (
    <section id="directorio" className="section-nb" aria-labelledby="directorio-title">
      <div className="container-nb">
        <header className="section-header-nb">
          <h2 id="directorio-title" className="section-title-nb">Directorio comercial destacado</h2>
          <p className="section-subtitle-nb">
            {filteredComercios.length} comercios verificados y calificados por la comunidad.
            Filtra por categoría o usa el buscador para encontrar lo que necesitas.
          </p>
        </header>

        <div className="mb-12 flex flex-col md:flex-row gap-4">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-text-light" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filtrar resultados... (nombre, rubro, tags)"
                className="input-nb pl-12"
                aria-label="Filtrar comercios mostrados"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar por categoría">
            {categoryTabs.map((catId) => {
              const isActive = activeCategory === catId;
              const catInfo = catId === 'todas' ? { name: 'Todas', color: '#000000', bgColor: '#FFFFFF' } : getCategoryInfo(catId);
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
                    'tag-nb font-display font-bold uppercase tracking-wide',
                    isActive ? 'tag-nb-active' : ''
                  )}
                  style={{ 
                    backgroundColor: isActive ? catInfo.color : catInfo.bgColor, 
                    color: isActive ? '#FFFFFF' : catInfo.color,
                    borderColor: isActive ? catInfo.color : '#000000'
                  }}
                >
                  {catInfo.name}
                  <span className={cn('px-2 py-0.5 rounded-none text-xs font-bold', isActive ? 'bg-white/30' : 'bg-black/10')}>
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
          className="grid-nb-3"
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
          <div className="text-center py-20">
            <svg className="w-20 h-20 mx-auto text-text-light mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-2xl font-display font-bold text-text-default mb-3">No se encontraron comercios</h3>
            <p className="text-text-muted mb-8">Intenta con otros términos de búsqueda o selecciona otra categoría.</p>
            <Button variant="outline" onClick={() => { setSearchQuery(''); setActiveCategory('todas'); }} className="btn-nb-lg">
              Limpiar filtros
            </Button>
          </div>
        )}

        <div className="mt-16 text-center">
          <Button variant="outline" size="lg" onClick={() => scrollToElement('anunciate')} className="btn-nb-xl inline-flex items-center gap-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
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
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 right-3 flex flex-wrap gap-2">
          <Badge variant="yellow" className="text-xs font-bold" style={{ backgroundColor: catInfo?.bgColor, color: catInfo?.color }}>
            {catInfo?.name}
          </Badge>
          {comercio.featured && (
            <Badge variant="black" className="text-xs font-bold">
              <Award className="w-3 h-3 mr-1" aria-hidden="true" />
              Destacado
            </Badge>
          )}
          {comercio.verified && (
            <Badge variant="green" className="text-xs font-bold" dot>
              Verificado
            </Badge>
          )}
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex justify-between">
          <div className="flex items-center gap-1 bg-white border-2 border-nb-black px-3 py-1.5 nb-shadow">
            <Star className="w-4 h-4 text-nb-yellow fill-current" aria-hidden="true" />
            <span className="text-sm font-display font-bold text-text-default">{comercio.rating.toFixed(1)}</span>
            <span className="text-xs text-text-muted">({comercio.reviewCount})</span>
          </div>
          <div className="flex items-center gap-1 bg-white border-2 border-nb-black px-3 py-1.5 nb-shadow">
            {isOpen ? (
              <>
                <span className="w-2 h-2 rounded-none bg-nb-green" aria-hidden="true" />
                <span className="text-sm font-display font-bold text-nb-green">Abierto</span>
              </>
            ) : (
              <span className="text-sm font-display font-bold text-text-muted">Cerrado</span>
            )}
          </div>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl font-display font-bold text-text-default mb-3 line-clamp-1 group-hover:text-nb-blue transition-colors duration-100">
          {comercio.name}
        </h3>
        <p className="text-sm text-text-muted mb-4 line-clamp-2 flex-1">
          {comercio.shortDescription}
        </p>

        <div className="flex items-center gap-3 text-sm text-text-muted mb-6">
          <MapPin className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
          <span className="truncate">{comercio.address.split(',')[0]}</span>
          <span className="text-text-muted">·</span>
          <span className="font-display font-bold">{comercio.neighborhood}</span>
        </div>

        <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t-2 border-nb-black">
          <a
            href={getPhoneLink(comercio.phone)}
            className="btn-nb-outline btn-nb-sm flex-1 sm:flex-none justify-center gap-1.5 text-text-muted hover:text-nb-green hover:bg-nb-green hover:text-white"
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
            className="btn-nb-outline btn-nb-sm flex-1 sm:flex-none justify-center gap-1.5 text-text-muted hover:text-nb-green hover:bg-nb-green hover:text-white"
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
            className="btn-nb-outline btn-nb-sm flex-1 sm:flex-none justify-center gap-1.5 text-text-muted hover:text-nb-blue hover:bg-nb-blue hover:text-white"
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
  const days = ['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={comercio.name}
      size="lg"
      closeOnOverlayClick={true}
      closeOnEscape={true}
    >
      <div className="space-y-8">
        <div className="aspect-[16/9] rounded-none overflow-hidden nb-border">
          <img
            src={comercio.images[0]}
            alt={comercio.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <Badge variant="yellow" style={{ backgroundColor: catInfo?.bgColor, color: catInfo?.color }}>
                {catInfo?.name}
              </Badge>
              {comercio.featured && <Badge variant="black">Destacado</Badge>}
              {comercio.verified && <Badge variant="green" dot>Verificado</Badge>}
            </div>
            <h3 className="text-2xl font-display font-bold text-text-default mb-3">{comercio.name}</h3>
            <div className="flex items-center gap-4 text-sm text-text-muted mb-4">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-nb-yellow fill-current" aria-hidden="true" />
                <span className="font-display font-bold">{comercio.rating.toFixed(1)}</span>
                <span className="text-text-muted">({comercio.reviewCount} reseñas)</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>{comercio.address}</span>
              </div>
            </div>
          </div>
          <ClientOnly fallback={<span className="text-sm font-display font-bold text-text-muted">Cargando...</span>}>
            {() => {
              const todayHours = comercio.hours[days[new Date().getDay()]];
              return (
                <div className="flex items-center gap-2">
                  <div className={cn(
                    'w-3 h-3 rounded-none',
                    todayHours && !todayHours.closed ? 'bg-nb-green' : 'bg-nb-red'
                  )} aria-hidden="true" />
                  <span className={cn(
                    'text-sm font-display font-bold',
                    todayHours && !todayHours.closed ? 'text-nb-green' : 'text-nb-red'
                  )}>
                    {todayHours && !todayHours.closed ? `Abierto hasta ${todayHours.close}` : 'Cerrado'}
                  </span>
                </div>
              );
            }}
          </ClientOnly>
        </div>

        <div className="grid-nb-2">
          <div className="space-y-6">
            <h4 className="font-display font-bold text-text-default flex items-center gap-2">
              <Phone className="w-5 h-5 text-nb-blue" aria-hidden="true" />
              Contacto
            </h4>
            <div className="space-y-3">
              <a href={getPhoneLink(comercio.phone)} className="flex items-center gap-3 text-text-default hover:text-nb-blue transition-colors duration-100">
                <Phone className="w-5 h-5 text-text-muted flex-shrink-0" aria-hidden="true" />
                <span>{formatPhone(comercio.phone)}</span>
              </a>
              <a href={getWhatsAppLink(comercio.whatsapp)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-text-default hover:text-nb-green transition-colors duration-100">
                <MessageCircle className="w-5 h-5 text-nb-green flex-shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              {comercio.email && (
                <a href={`mailto:${comercio.email}`} className="flex items-center gap-3 text-text-default hover:text-nb-blue transition-colors duration-100">
                  <svg className="w-5 h-5 text-text-muted flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  <span>{comercio.email}</span>
                </a>
              )}
              {comercio.website && (
                <a href={comercio.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-text-default hover:text-nb-blue transition-colors duration-100">
                  <svg className="w-5 h-5 text-text-muted flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
                  <span>Sitio web</span>
                </a>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="font-display font-bold text-text-default flex items-center gap-2">
              <Clock className="w-5 h-5 text-nb-blue" aria-hidden="true" />
              Horarios
            </h4>
            <div className="space-y-1 bg-nb-gray nb-border p-4">
              {Object.entries(comercio.hours).map(([day, hours]) => (
                <div key={day} className="flex justify-between text-sm">
                  <span className="capitalize text-text-muted">{day}</span>
                  <span className="font-display font-bold text-text-default">
                    {hours.closed ? 'Cerrado' : `${hours.open} - ${hours.close}`}
                    {hours.note && ` (${hours.note})`}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="font-display font-bold text-text-default flex items-center gap-2">
            <Truck className="w-5 h-5 text-nb-blue" aria-hidden="true" />
            Servicios y comodidades
          </h4>
          <div className="flex flex-wrap gap-2">
            {comercio.services.map((service) => (
              <Badge key={service} variant="white" size="sm" dot>
                {service}
              </Badge>
            ))}
          </div>
        </div>

        <div className="space-y-6 pt-6 border-t-2 border-nb-black">
          <h4 className="font-display font-bold text-text-default flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-nb-blue" aria-hidden="true" />
            Métodos de pago
          </h4>
          <div className="flex flex-wrap gap-2">
            {comercio.paymentMethods.map((method) => (
              <Badge key={method} variant="white" size="sm">
                {method}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-6 border-t-2 border-nb-black">
          <a
            href={getPhoneLink(comercio.phone)}
            className="btn-nb-primary btn-nb-lg flex-1 sm:flex-none justify-center"
            onClick={onClose}
          >
            <Phone className="w-5 h-5" aria-hidden="true" />
            Llamar ahora
          </a>
          <a
            href={getWhatsAppLink(comercio.whatsapp, `Hola ${comercio.name}, vi su ficha en Patagonia Local`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-nb-green btn-nb-lg flex-1 sm:flex-none justify-center"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            WhatsApp
          </a>
          <a
            href={getGoogleMapsLink(comercio.coordinates.lat, comercio.coordinates.lng, comercio.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-nb-blue btn-nb-lg flex-1 sm:flex-none justify-center"
          >
            <Navigation className="w-5 h-5" aria-hidden="true" />
            Ver en mapa
          </a>
        </div>
      </div>
    </Modal>
  );
}