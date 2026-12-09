'use client';

import { useState } from 'react';
import { MapPin, Clock, AlertTriangle, Star, Heart, Camera, TreePine, Building, Mountain, Anchor, Sun, Cloud, CloudRain, CloudSnow } from 'lucide-react';
import { cn, scrollToElement } from '@/utils/helpers';
import { atractivos, getFeaturedAtractivos } from '@/data/turismo';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';

const categoryLabels: Record<string, { label: string; icon: React.ComponentType<{ className?: string }>; color: string }> = {
  naturaleza: { label: 'Naturaleza', icon: TreePine, color: '#10B981' },
  historia: { label: 'Historia', icon: Building, color: '#F59E0B' },
  cultura: { label: 'Cultura', icon: Heart, color: '#EC4899' },
  aventura: { label: 'Aventura', icon: Mountain, color: '#EF4444' },
  ciudad: { label: 'Ciudad', icon: Anchor, color: '#3B82F6' },
};

const difficultyLabels = {
  facil: { label: 'Fácil', color: '#10B981' },
  moderado: { label: 'Moderado', color: '#F59E0B' },
  dificil: { label: 'Difícil', color: '#EF4444' },
};

const priceLabels = {
  gratis: { label: 'Gratis', color: '#10B981' },
  bajo: { label: 'Bajo', color: '#3B82F6' },
  medio: { label: 'Medio', color: '#F59E0B' },
  alto: { label: 'Alto', color: '#EF4444' },
};

const weatherIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  sun: Sun,
  cloud: Cloud,
  'cloud-rain': CloudRain,
  'cloud-snow': CloudSnow,
  'cloud-sun': Sun,
};

interface AtractivoCardProps {
  atractivo: typeof atractivos[0];
  index: number;
  onClick: (atractivo: typeof atractivos[0]) => void;
}

function AtractivoCard({ atractivo, index, onClick }: AtractivoCardProps) {
  const catInfo = categoryLabels[atractivo.category] || { label: 'Otros', icon: MapPin, color: '#64748b' };
  const diffInfo = difficultyLabels[atractivo.difficulty] || { label: 'Fácil', color: '#10B981' };
  const priceInfo = priceLabels[atractivo.priceRange] || { label: 'Gratis', color: '#10B981' };
  const CatIcon = catInfo.icon || MapPin;

  return (
    <Card
      variant="interactive"
      padding="none"
      className="h-full flex flex-col overflow-hidden"
      onClick={() => onClick(atractivo)}
      onKeyDown={(e) => e.key === 'Enter' && onClick(atractivo)}
      tabIndex={0}
      role="button"
      aria-label={`Ver detalles de ${atractivo.name}: ${atractivo.shortDescription}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={atractivo.images[0]}
          alt={atractivo.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
          <Badge variant="primary" style={{ backgroundColor: catInfo?.color, color: 'white' }}>
            <CatIcon className="w-3 h-3 mr-1" aria-hidden="true" />
            {catInfo?.label}
          </Badge>
          <Badge variant="amber" style={{ backgroundColor: diffInfo.color + '20', color: diffInfo.color }}>
            {diffInfo.label}
          </Badge>
          <Badge variant="outline" style={{ backgroundColor: priceInfo.color + '20', color: priceInfo.color }}>
            {priceInfo.label}
          </Badge>
          {atractivo.featured && (
            <Badge variant="featured" className="text-xs">
              <Star className="w-3 h-3 mr-1 fill-current" aria-hidden="true" />
              Imperdible
            </Badge>
          )}
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-xl font-semibold text-text-default mb-2 group-hover:text-primary-default transition-colors line-clamp-1">
          {atractivo.name}
        </h3>
        <p className="text-sm text-text-muted mb-4 line-clamp-2 flex-1">
          {atractivo.shortDescription}
        </p>

        <div className="flex items-center gap-4 text-sm text-text-muted mb-4 pt-4 border-t border-surface-border">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
            <span>{atractivo.visitDuration}</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
            <span className="truncate">{atractivo.neighborhood}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-auto">
          {atractivo.highlights.slice(0, 3).map((highlight) => (
            <Badge key={highlight} variant="outline" size="sm" className="line-clamp-1">
              {highlight}
            </Badge>
          ))}
        </div>
      </div>
    </Card>
  );
}

interface AtractivoModalProps {
  atractivo: typeof atractivos[0] | null;
  isOpen: boolean;
  onClose: () => void;
}

function AtractivoModal({ atractivo, isOpen, onClose }: AtractivoModalProps) {
  if (!atractivo) return null;

  const catInfo = categoryLabels[atractivo.category];
  const diffInfo = difficultyLabels[atractivo.difficulty];
  const priceInfo = priceLabels[atractivo.priceRange];
  const CatIcon = catInfo?.icon || MapPin;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={atractivo.name}
      size="xl"
      closeOnOverlayClick={true}
      closeOnEscape={true}
    >
      <div className="space-y-6 max-h-[80vh] overflow-y-auto">
        <div className="aspect-[16/9] rounded-xl overflow-hidden relative">
          <img
            src={atractivo.images[0]}
            alt={atractivo.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
            <Badge variant="primary" style={{ backgroundColor: catInfo?.color, color: 'white' }}>
              <CatIcon className="w-3 h-3 mr-1" aria-hidden="true" />
              {catInfo?.label}
            </Badge>
            <Badge variant="amber" style={{ backgroundColor: diffInfo.color + '20', color: diffInfo.color }}>
              {diffInfo.label}
            </Badge>
            <Badge variant="outline" style={{ backgroundColor: priceInfo.color + '20', color: priceInfo.color }}>
              {priceInfo.label}
            </Badge>
            {atractivo.featured && (
              <Badge variant="featured" className="text-xs">
                <Star className="w-3 h-3 mr-1 fill-current" aria-hidden="true" />
                Imperdible
              </Badge>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-text-default mb-3">Descripción</h3>
              <p className="text-text-muted leading-relaxed">{atractivo.description}</p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-text-default mb-3 flex items-center gap-2">
                <Camera className="w-5 h-5 text-accent-turquoise" aria-hidden="true" />
                Lo más destacado
              </h3>
              <ul className="space-y-2">
                {atractivo.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3 text-text-muted">
                    <span className="w-5 h-5 flex-shrink-0 mt-0.5 text-accent-turquoise">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-text-default mb-3 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-accent-amber" aria-hidden="true" />
                Consejos prácticos
              </h3>
              <ul className="space-y-2">
                {atractivo.tips.map((tip) => (
                  <li key={tip} className="flex items-start gap-3 text-text-muted">
                    <span className="w-5 h-5 flex-shrink-0 mt-0.5 text-accent-amber">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" /></svg>
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {atractivo.schedule && (
              <div>
                <h3 className="text-xl font-semibold text-text-default mb-3 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-accent-turquoise" aria-hidden="true" />
                  Horarios
                </h3>
                <div className="grid grid-cols-2 gap-4 bg-surface-muted rounded-xl p-4">
                  <div>
                    <p className="text-sm text-text-muted mb-1">Verano (oct-mar)</p>
                    <p className="font-medium text-text-default">{atractivo.schedule.summer}</p>
                  </div>
                  <div>
                    <p className="text-sm text-text-muted mb-1">Invierno (abr-sep)</p>
                    <p className="font-medium text-text-default">{atractivo.schedule.winter}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-surface-muted rounded-xl p-5 space-y-4">
              <h4 className="font-semibold text-text-default flex items-center gap-2">
                <MapPin className="w-5 h-5 text-accent-turquoise" aria-hidden="true" />
                Ubicación
              </h4>
              <p className="text-text-muted">{atractivo.address}</p>
              <p className="text-sm text-text-muted">{atractivo.neighborhood}</p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <MapPin className="w-4 h-4 mr-1" aria-hidden="true" />
                  Cómo llegar
                </Button>
                <Button variant="primary" size="sm" className="flex-1">
                  <Camera className="w-4 h-4 mr-1" aria-hidden="true" />
                  Ver fotos
                </Button>
              </div>
            </div>

            <div className="bg-surface-muted rounded-xl p-5 space-y-4">
              <h4 className="font-semibold text-text-default flex items-center gap-2">
                <Clock className="w-5 h-5 text-accent-turquoise" aria-hidden="true" />
                Info práctica
              </h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <span className="w-10 h-10 rounded-xl bg-surface-default flex items-center justify-center text-accent-turquoise">
                    <Clock className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-text-muted">Duración visita</p>
                    <p className="font-medium text-text-default">{atractivo.visitDuration}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="w-10 h-10 rounded-xl bg-surface-default flex items-center justify-center text-accent-turquoise">
                    <Sun className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-text-muted">Mejor época</p>
                    <p className="font-medium text-text-default">{atractivo.bestTime}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="w-10 h-10 rounded-xl bg-surface-default flex items-center justify-center text-accent-turquoise">
                    <Anchor className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-text-muted">Dificultad</p>
                    <p className="font-medium text-text-default" style={{ color: diffInfo.color }}>{diffInfo.label}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="w-10 h-10 rounded-xl bg-surface-default flex items-center justify-center text-accent-turquoise">
                    <Heart className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-text-muted">Costo estimado</p>
                    <p className="font-medium text-text-default" style={{ color: priceInfo.color }}>{priceInfo.label}</p>
                  </div>
                </div>
              </div>
            </div>

            {atractivo.contact && (
              <div className="bg-surface-muted rounded-xl p-5 space-y-3">
                <h4 className="font-semibold text-text-default flex items-center gap-2">
                  <Phone className="w-5 h-5 text-accent-turquoise" aria-hidden="true" />
                  Contacto
                </h4>
                <a href={`tel:${atractivo.contact.phone}`} className="flex items-center gap-2 text-text-default hover:text-primary-default transition-colors">
                  <Phone className="w-5 h-5 text-text-muted" aria-hidden="true" />
                  <span>{atractivo.contact.phone}</span>
                </a>
                <a href={atractivo.contact.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-text-default hover:text-primary-default transition-colors">
                  <svg className="w-5 h-5 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
                  <span>Sitio web</span>
                </a>
                <a href={`mailto:${atractivo.contact.email}`} className="flex items-center gap-2 text-text-default hover:text-primary-default transition-colors">
                  <svg className="w-5 h-5 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  <span>Email</span>
                </a>
              </div>
            )}

            {atractivo.services && atractivo.services.length > 0 && (
              <div className="bg-surface-muted rounded-xl p-5 space-y-3">
                <h4 className="font-semibold text-text-default flex items-center gap-2">
                  <Truck className="w-5 h-5 text-accent-turquoise" aria-hidden="true" />
                  Servicios disponibles
                </h4>
                <div className="flex flex-wrap gap-2">
                  {atractivo.services.map((service) => (
                    <Badge key={service} variant="outline" size="sm" dot>
                      {service}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
}

export function Tourism() {
  const [selectedAtractivo, setSelectedAtractivo] = useState<typeof atractivos[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const featuredAtractivos = getFeaturedAtractivos();

  const handleAtractivoClick = (atractivo: typeof atractivos[0]) => {
    setSelectedAtractivo(atractivo);
    setIsModalOpen(true);
  };

  return (
    <section id="turismo" className="section bg-surface-muted" aria-labelledby="turismo-title">
      <div className="container-custom">
        <header className="section-header">
          <h2 id="turismo-title" className="section-title">Turismo y panoramas imperdibles</h2>
          <p className="section-subtitle">
            Descubre los atractivos más emblemáticos de la Patagonia chilena.
            Naturaleza, historia y aventura en la puerta de entrada a la Antártica.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" role="list" aria-label="Atractivos turísticos destacados">
          {featuredAtractivos.map((atractivo, index) => (
            <AtractivoCard
              key={atractivo.id}
              atractivo={atractivo}
              index={index}
              onClick={handleAtractivoClick}
            />
          ))}
        </div>

        <div className="mt-12">
          <h3 className="text-xl font-semibold text-text-default text-center mb-6">Más atractivos para explorar</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {atractivos.filter(a => !a.featured).map((atractivo, index) => (
              <AtractivoCard
                key={atractivo.id}
                atractivo={atractivo}
                index={index}
                onClick={handleAtractivoClick}
              />
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" onClick={() => scrollToElement('datos-utiles')} className="inline-flex items-center gap-2">
            Ver datos útiles y emergencias
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </Button>
        </div>
      </div>

      <AtractivoModal
        atractivo={selectedAtractivo}
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setSelectedAtractivo(null); }}
      />
    </section>
  );
}