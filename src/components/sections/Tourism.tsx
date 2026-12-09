'use client';

import { useState } from 'react';
import { MapPinIcon, ClockIcon, AlertTriangleIcon, StarIcon, CameraIcon, AnchorIcon } from '@/components/ui/Icons';
import { cn, scrollToElement } from '@/utils/helpers';
import { atractivos, getFeaturedAtractivos } from '@/data/turismo';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';

const categoryLabels: Record<string, { label: string; icon: React.ComponentType<{ className?: string }>; color: string }> = {
  naturaleza: { label: 'Naturaleza', icon: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1M9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>, color: '#00CC66' },
  historia: { label: 'Historia', icon: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>, color: '#FF6600' },
  cultura: { label: 'Cultura', icon: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg>, color: '#FF0099' },
  aventura: { label: 'Aventura', icon: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1M9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>, color: '#FF3333' },
  ciudad: { label: 'Ciudad', icon: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>, color: '#0066FF' },
};

const difficultyLabels = {
  facil: { label: 'Fácil', color: '#00CC66' },
  moderado: { label: 'Moderado', color: '#FF6600' },
  dificil: { label: 'Difícil', color: '#FF3333' },
};

const priceLabels = {
  gratis: { label: 'Gratis', color: '#00CC66' },
  bajo: { label: 'Bajo', color: '#0066FF' },
  medio: { label: 'Medio', color: '#FF6600' },
  alto: { label: 'Alto', color: '#FF3333' },
};

interface AtractivoCardProps {
  atractivo: typeof atractivos[0];
  index: number;
  onClick: (atractivo: typeof atractivos[0]) => void;
}

function AtractivoCard({ atractivo, index, onClick }: AtractivoCardProps) {
  const catInfo = categoryLabels[atractivo.category] || { label: 'Otros', icon: () => <MapPinIcon className="w-5 h-5" />, color: '#666666' };
  const diffInfo = difficultyLabels[atractivo.difficulty] || { label: 'Fácil', color: '#00CC66' };
  const priceInfo = priceLabels[atractivo.priceRange] || { label: 'Gratis', color: '#00CC66' };
  const CatIcon = catInfo.icon;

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
      <div className="p-6 h-full flex flex-col">
        <div className="flex flex-wrap gap-2 mb-4">
          <Badge variant="yellow" style={{ backgroundColor: catInfo?.color, color: '#FFFFFF' }}>
            <CatIcon className="w-3 h-3 mr-1" aria-hidden="true" />
            {catInfo?.label}
          </Badge>
          <Badge variant="orange" style={{ backgroundColor: diffInfo.color, color: '#FFFFFF' }}>
            {diffInfo.label}
          </Badge>
          <Badge variant="blue" style={{ backgroundColor: priceInfo.color, color: '#FFFFFF' }}>
            {priceInfo.label}
          </Badge>
          {atractivo.featured && (
            <Badge variant="black" className="text-xs">
              <StarIcon className="w-3 h-3 mr-1" aria-hidden="true" />
              Imperdible
            </Badge>
          )}
        </div>

        <h3 className="text-xl font-display font-bold text-text-default mb-3 group-hover:text-nb-blue transition-colors duration-100 line-clamp-1">
          {atractivo.name}
        </h3>
        <p className="text-sm text-text-muted mb-5 line-clamp-2 flex-1">
          {atractivo.shortDescription}
        </p>

        <div className="flex items-center gap-4 text-sm text-text-muted mb-5 pt-4 border-t-2 border-nb-black">
          <div className="flex items-center gap-1">
            <ClockIcon className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
            <span>{atractivo.visitDuration}</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPinIcon className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
            <span className="truncate">{atractivo.neighborhood}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-auto">
          {atractivo.highlights.slice(0, 3).map((highlight) => (
            <Badge key={highlight} variant="white" size="sm" className="line-clamp-1">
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

  const catInfo = categoryLabels[atractivo.category] || { label: 'Otros', icon: () => <MapPinIcon className="w-5 h-5" />, color: '#666666' };
  const diffInfo = difficultyLabels[atractivo.difficulty] || { label: 'Fácil', color: '#00CC66' };
  const priceInfo = priceLabels[atractivo.priceRange] || { label: 'Gratis', color: '#00CC66' };
  const CatIcon = catInfo.icon;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={atractivo.name}
      size="xl"
      closeOnOverlayClick={true}
      closeOnEscape={true}
    >
      <div className="space-y-8 max-h-[85vh] overflow-y-auto">
        <div className="p-6 bg-nb-gray nb-border">
          <div className="flex flex-wrap gap-2 mb-4">
            <Badge variant="yellow" style={{ backgroundColor: catInfo?.color, color: '#FFFFFF' }}>
              <CatIcon className="w-3 h-3 mr-1" aria-hidden="true" />
              {catInfo?.label}
            </Badge>
            <Badge variant="orange" style={{ backgroundColor: diffInfo.color, color: '#FFFFFF' }}>
              {diffInfo.label}
            </Badge>
            <Badge variant="blue" style={{ backgroundColor: priceInfo.color, color: '#FFFFFF' }}>
              {priceInfo.label}
            </Badge>
            {atractivo.featured && (
              <Badge variant="black" className="text-xs">
                <StarIcon className="w-3 h-3 mr-1" aria-hidden="true" />
                Imperdible
              </Badge>
            )}
          </div>

          <h3 className="text-2xl font-display font-bold text-text-default mb-4">{atractivo.name}</h3>
          <p className="text-text-muted leading-relaxed">{atractivo.description}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-display font-bold text-text-default mb-4 flex items-center gap-2">
                <CameraIcon className="w-6 h-6 text-nb-blue" aria-hidden="true" />
                Lo más destacado
              </h3>
              <ul className="space-y-3">
                {atractivo.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3 text-text-muted">
                    <span className="w-6 h-6 flex-shrink-0 mt-0.5 text-nb-yellow nb-border flex items-center justify-center">
                      <StarIcon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-display font-bold text-text-default mb-4 flex items-center gap-2">
                <AlertTriangleIcon className="w-6 h-6 text-nb-orange" aria-hidden="true" />
                Consejos prácticos
              </h3>
              <ul className="space-y-3">
                {atractivo.tips.map((tip) => (
                  <li key={tip} className="flex items-start gap-3 text-text-muted">
                    <span className="w-6 h-6 flex-shrink-0 mt-0.5 text-nb-orange nb-border flex items-center justify-center">
                      <AlertTriangleIcon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {atractivo.schedule && (
              <div>
                <h3 className="text-2xl font-display font-bold text-text-default mb-4 flex items-center gap-2">
                  <ClockIcon className="w-6 h-6 text-nb-blue" aria-hidden="true" />
                  Horarios
                </h3>
                <div className="grid grid-cols-2 gap-4 bg-nb-gray nb-border p-6">
                  <div>
                    <p className="text-sm text-text-muted mb-1">Verano (oct-mar)</p>
                    <p className="font-display font-bold text-text-default">{atractivo.schedule.summer}</p>
                  </div>
                  <div>
                    <p className="text-sm text-text-muted mb-1">Invierno (abr-sep)</p>
                    <p className="font-display font-bold text-text-default">{atractivo.schedule.winter}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-nb-gray nb-border p-6 space-y-4">
              <h4 className="font-display font-bold text-text-default flex items-center gap-2">
                <MapPinIcon className="w-6 h-6 text-nb-blue" aria-hidden="true" />
                Ubicación
              </h4>
              <p className="text-text-muted">{atractivo.address}</p>
              <p className="text-sm text-text-muted">{atractivo.neighborhood}</p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="btn-nb-sm flex-1">
                  <MapPinIcon className="w-4 h-4 mr-1" aria-hidden="true" />
                  Cómo llegar
                </Button>
                <Button variant="blue" size="sm" className="btn-nb-sm flex-1">
                  <CameraIcon className="w-4 h-4 mr-1" aria-hidden="true" />
                  Ver fotos
                </Button>
              </div>
            </div>

            <div className="bg-nb-gray nb-border p-6 space-y-4">
              <h4 className="font-display font-bold text-text-default flex items-center gap-2">
                <ClockIcon className="w-6 h-6 text-nb-blue" aria-hidden="true" />
                Info práctica
              </h4>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm">
                  <span className="w-12 h-12 rounded-none bg-white nb-border flex items-center justify-center text-nb-blue">
                    <ClockIcon className="w-6 h-6" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-text-muted">Duración visita</p>
                    <p className="font-display font-bold text-text-default">{atractivo.visitDuration}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="w-12 h-12 rounded-none bg-white nb-border flex items-center justify-center text-nb-orange">
                    <SunIcon className="w-6 h-6" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-text-muted">Mejor época</p>
                    <p className="font-display font-bold text-text-default">{atractivo.bestTime}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="w-12 h-12 rounded-none bg-white nb-border flex items-center justify-center text-nb-orange">
                    <AnchorIcon className="w-6 h-6" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-text-muted">Dificultad</p>
                    <p className="font-display font-bold text-text-default" style={{ color: difficultyLabels[atractivo.difficulty as keyof typeof difficultyLabels]?.color || '#00CC66' }}>{difficultyLabels[atractivo.difficulty as keyof typeof difficultyLabels]?.label || 'Fácil'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="w-12 h-12 rounded-none bg-white nb-border flex items-center justify-center text-nb-red">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </span>
                  </div>
                  <div>
                    <p className="text-text-muted">Costo estimado</p>
                    <p className="font-display font-bold text-text-default" style={{ color: priceLabels[atractivo.priceRange as keyof typeof priceLabels]?.color || '#00CC66' }}>{priceLabels[atractivo.priceRange as keyof typeof priceLabels]?.label || 'Gratis'}</p>
                  </div>
                </div>
              </div>
            </div>

            {atractivo.contact && (
              <div className="bg-nb-gray nb-border p-6 space-y-3">
                <h4 className="font-display font-bold text-text-default flex items-center gap-2">
                  <PhoneIcon className="w-6 h-6 text-nb-blue" aria-hidden="true" />
                  Contacto
                </h4>
                <a href={`tel:${atractivo.contact.phone}`} className="flex items-center gap-2 text-text-default hover:text-nb-blue transition-colors duration-100">
                  <PhoneIcon className="w-5 h-5 text-text-muted" aria-hidden="true" />
                  <span>{atractivo.contact.phone}</span>
                </a>
                <a href={atractivo.contact.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-text-default hover:text-nb-blue transition-colors duration-100">
                  <svg className="w-5 h-5 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0 3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
                  <span>Sitio web</span>
                </a>
                <a href={`mailto:${atractivo.contact.email}`} className="flex items-center gap-2 text-text-default hover:text-nb-blue transition-colors duration-100">
                  <svg className="w-5 h-5 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  <span>Email</span>
                </a>
              </div>
            )}

            {atractivo.services && atractivo.services.length > 0 && (
              <div className="bg-nb-gray nb-border p-6 space-y-3">
                <h4 className="font-display font-bold text-text-default flex items-center gap-2">
                  <TruckIcon className="w-6 h-6 text-nb-blue" aria-hidden="true" />
                  Servicios disponibles
                </h4>
                <div className="flex flex-wrap gap-2">
                  {atractivo.services.map((service) => (
                    <Badge key={service} variant="white" size="sm" dot>
                      {service}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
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
    <section id="turismo" className="section-nb bg-nb-gray" aria-labelledby="turismo-title">
      <div className="container-nb">
        <header className="section-header-nb">
          <h2 id="turismo-title" className="section-title-nb">Turismo y panoramas imperdibles</h2>
          <p className="section-subtitle-nb">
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

        <div className="mt-16">
          <h3 className="text-2xl font-display font-bold text-text-default text-center mb-10">Más atractivos para explorar</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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

        <div className="mt-16 text-center">
          <Button variant="outline" size="lg" onClick={() => scrollToElement('datos-utiles')} className="btn-nb-xl inline-flex items-center gap-2">
            Ver datos útiles y emergencias
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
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