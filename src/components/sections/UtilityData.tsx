'use client';

import { useState } from 'react';
import { Phone, Shield, Flame, Anchor, Search, Zap, Droplets, Building, Truck, Wifi, MapPin, Clock, AlertTriangle, CheckCircle, XCircle, Sun, Cloud, CloudRain, CloudSnow } from 'lucide-react';
import { cn } from '@/utils/helpers';
import { serviciosEmergencia, getAllEmergencias, getAllPasosFronterizos, getAllTransbordadores, climaInicial } from '@/data/servicios';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

const emergencyServices = getAllEmergencias().filter(s => s.category === 'emergencia');
const utilityServices = getAllEmergencias().filter(s => s.category === 'utilidad');
const pasosFronterizos = getAllPasosFronterizos();
const transbordadores = getAllTransbordadores();

const weatherIconComponents: Record<string, React.ComponentType<{ className?: string }>> = {
  sun: Sun,
  cloud: Cloud,
  'cloud-rain': CloudRain,
  'cloud-snow': CloudSnow,
  'cloud-sun': Sun,
};

function EmergencyCard({ service }: { service: typeof emergencyServices[0] }) {
  const Icon = {
    ambulance: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    flame: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 18.657A8 8 0 016.343 7.343m11.314 11.314A8 8 0 016.343 7.343m0 0l7.071 7.071M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    shield: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
    anchor: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    search: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>,
  }[service.icon] || (() => <Phone className="w-6 h-6" />);

  return (
    <Card variant="default" padding="md" className="text-center h-full group">
      <div className={cn('inline-flex items-center justify-center w-14 h-14 rounded-xl mb-4 transition-colors group-hover:scale-110', `bg-[${service.color}20]`)} style={{ backgroundColor: service.color + '20' }}>
        <Icon className={cn('text-[1.25rem]', `text-[${service.color}]`)} aria-hidden="true" />
      </div>
      <h3 className="font-semibold text-text-default mb-1">{service.shortName}</h3>
      <p className="text-sm text-text-muted mb-3">{service.description}</p>
      <a
        href={`tel:${service.number.replace(/\D/g, '')}`}
        className={cn('inline-flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl font-semibold text-lg transition-all duration-fast', `bg-[${service.color}] text-white hover:opacity-90`)}
        style={{ backgroundColor: service.color }}
        aria-label={`Llamar al ${service.shortName} ${service.number}`}
      >
        <Phone className="w-5 h-5" aria-hidden="true" />
        <span>{service.number}</span>
      </a>
      {service.available24h && (
        <Badge variant="success" className="mt-3" dot>
          24/7
        </Badge>
      )}
    </Card>
  );
}

function UtilityCard({ service }: { service: typeof utilityServices[0] }) {
  const Icon = {
    phone: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>,
    zap: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
    droplets: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>,
    building: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>,
  }[service.icon] || (() => <Phone className="w-6 h-6" />);

  return (
    <Card variant="default" padding="md" className="h-full">
      <div className="flex items-start gap-4">
        <div className={cn('flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center', `bg-[${service.color}20]`)} style={{ backgroundColor: service.color + '20' }}>
          <Icon className={cn(`text-[${service.color}]`)} aria-hidden="true" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-text-default mb-1">{service.shortName}</h3>
          <p className="text-sm text-text-muted mb-2">{service.description}</p>
          <a
            href={`tel:${service.number.replace(/\D/g, '')}`}
            className={cn('inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors', `text-[${service.color}] hover:bg-[${service.color}10]`)}
            style={{ color: service.color }}
            aria-label={`Llamar a ${service.shortName} ${service.number}`}
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>{service.number}</span>
          </a>
        </div>
      </div>
    </Card>
  );
}

function PasoCard({ paso }: { paso: typeof pasosFronterizos[0] }) {
  const statusConfig = {
    abierto: { label: 'Abierto', color: '#10B981', icon: CheckCircle },
    cerrado: { label: 'Cerrado', color: '#EF4444', icon: XCircle },
    restringido: { label: 'Restringido', color: '#F59E0B', icon: AlertTriangle },
  };
  const status = statusConfig[paso.status];

  return (
    <Card variant="default" padding="md" className="h-full">
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-text-default mb-1">{paso.name}</h3>
          <p className="text-sm text-text-muted">Hacia {paso.country} · {paso.distanceFromPA}</p>
        </div>
        <Badge variant="outline" style={{ backgroundColor: status.color + '20', color: status.color }} dot>
          <status.icon className="w-3 h-3" aria-hidden="true" />
          {status.label}
        </Badge>
      </div>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-text-muted">
          <Clock className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
          <span>{paso.schedule}</span>
        </div>
      </div>

      <div className="space-y-1 mb-4">
        <p className="text-xs font-medium text-text-muted uppercase tracking-wide">Requisitos principales:</p>
        <ul className="space-y-1">
          {paso.requirements.slice(0, 3).map((req, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-text-muted">
              <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-green-500" aria-hidden="true" />
              <span>{req}</span>
            </li>
          ))}
          {paso.requirements.length > 3 && (
            <li className="text-sm text-text-muted">+ {paso.requirements.length - 3} más...</li>
          )}
        </ul>
      </div>

      <a
        href={`tel:${paso.contact.replace(/\D/g, '')}`}
        className="btn-outline w-full justify-center text-sm"
        aria-label={`Contactar complejo fronterizo ${paso.name}`}
      >
        <Phone className="w-4 h-4" aria-hidden="true" />
        Contactar
      </a>
    </Card>
  );
}

function TransbordadorCard({ trans }: { trans: typeof transbordadores[0] }) {
  return (
    <Card variant="default" padding="md" className="h-full">
      <h3 className="font-semibold text-text-default mb-2">{trans.route}</h3>
      <p className="text-sm text-text-muted mb-3">{trans.company}</p>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-text-muted">
          <Clock className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
          <span>{trans.duration}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-text-muted">
          <MapPin className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
          <span>{trans.frequency}</span>
        </div>
      </div>

      <p className="text-xs text-text-muted mb-4 line-clamp-2">{trans.notes}</p>

      <div className="flex gap-2">
        <a
          href={`tel:${trans.contact.replace(/\D/g, '')}`}
          className="btn-outline flex-1 justify-center text-sm"
          aria-label={`Llamar a ${trans.company}`}
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          Llamar
        </a>
        <a
          href={trans.website}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary flex-1 justify-center text-sm"
          aria-label={`Ver web de ${trans.company}`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
          Web
        </a>
      </div>
    </Card>
  );
}

export function UtilityData() {
  const [clima] = useState(climaInicial);
  const WeatherIcon = weatherIconComponents[clima.icon] || Sun;

  return (
    <section id="datos-utiles" className="section" aria-labelledby="datos-utiles-title">
      <div className="container-custom">
        <header className="section-header">
          <h2 id="datos-utiles-title" className="section-title">Datos útiles y emergencias</h2>
          <p className="section-subtitle">
            Información esencial para residentes y visitantes. Números de emergencia, pasos fronterizos, 
            conectividad marítima y clima actual.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <section aria-labelledby="emergencias-title">
              <h3 id="emergencias-title" className="text-xl font-semibold text-text-default mb-4 flex items-center gap-2">
                <Shield className="w-6 h-6 text-primary-default" aria-hidden="true" />
                Teléfonos de emergencia
              </h3>
              <p className="text-sm text-text-muted mb-4">Todos los números son gratuitos y funcionan 24/7. En móviles, tocar para llamar directamente.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {emergencyServices.map((service) => (
                  <EmergencyCard key={service.id} service={service} />
                ))}
              </div>
            </section>

            <section aria-labelledby="utilidad-title">
              <h3 id="utilidad-title" className="text-xl font-semibold text-text-default mb-4 flex items-center gap-2">
                <Building className="w-6 h-6 text-accent-turquoise" aria-hidden="true" />
                Servicios de utilidad pública
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {utilityServices.map((service) => (
                  <UtilityCard key={service.id} service={service} />
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-8">
            <section aria-labelledby="clima-title">
              <h3 id="clima-title" className="text-xl font-semibold text-text-default mb-4 flex items-center gap-2">
                <Sun className="w-6 h-6 text-accent-amber" aria-hidden="true" />
                Clima en Punta Arenas
              </h3>
              <Card variant="featured" padding="lg" className="text-center">
                <div className="flex items-center justify-center gap-4 mb-4">
                  <WeatherIcon className="w-16 h-16 text-accent-turquoise" aria-hidden="true" />
                  <div className="text-left">
                    <p className="text-4xl font-bold text-text-default">{clima.temperature}°C</p>
                    <p className="text-text-muted capitalize">{clima.condition}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-surface-muted rounded-xl p-3">
                    <p className="text-sm text-text-muted">Viento</p>
                    <p className="font-medium text-text-default">{clima.wind}</p>
                  </div>
                  <div className="bg-surface-muted rounded-xl p-3">
                    <p className="text-sm text-text-muted">Humedad</p>
                    <p className="font-medium text-text-default">{clima.humidity}%</p>
                  </div>
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  {clima.forecast.slice(0, 5).map((day, i) => {
                    const DayIcon = weatherIconComponents[day.icon] || Sun;
                    return (
                      <div key={i} className="bg-surface-muted rounded-xl p-3 min-w-[80px] text-center">
                        <p className="text-xs font-medium text-text-muted">{day.day}</p>
                        <DayIcon className="w-6 h-6 mx-auto my-1 text-accent-turquoise" aria-hidden="true" />
                        <p className="text-sm font-semibold text-text-default">{day.max}°/{day.min}°</p>
                      </div>
                    );
                  })}
                </div>
                <p className="text-xs text-text-light mt-3">Actualizado: {new Date(clima.updatedAt).toLocaleString('es-CL')}</p>
              </Card>
            </section>

            <section aria-labelledby="pasos-title">
              <h3 id="pasos-title" className="text-xl font-semibold text-text-default mb-4 flex items-center gap-2">
                <MapPin className="w-6 h-6 text-primary-default" aria-hidden="true" />
                Pasos fronterizos a Argentina
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {pasosFronterizos.map((paso) => (
                  <PasoCard key={paso.id} paso={paso} />
                ))}
              </div>
            </section>

            <section aria-labelledby="transbordadores-title">
              <h3 id="transbordadores-title" className="text-xl font-semibold text-text-default mb-4 flex items-center gap-2">
                <Anchor className="w-6 h-6 text-accent-turquoise" aria-hidden="true" />
                Conectividad marítima (Transbordadores)
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {transbordadores.map((trans) => (
                  <TransbordadorCard key={trans.id} trans={trans} />
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}