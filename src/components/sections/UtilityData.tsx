'use client';

import { useState } from 'react';
import { PhoneIcon, ShieldIcon, FlameIcon, AnchorIcon, SearchIcon, ZapIcon, DropletsIcon, BuildingIcon, TruckIcon, WifiIcon, MapPinIcon, ClockIcon, AlertTriangleIcon, CheckCircleIcon, XCircleIcon, SunIcon, CloudIcon, CloudRainIcon, CloudSnowIcon } from '@/components/ui/Icons';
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
  sun: SunIcon,
  cloud: CloudIcon,
  'cloud-rain': CloudRainIcon,
  'cloud-snow': CloudSnowIcon,
  'cloud-sun': SunIcon,
};

function EmergencyCard({ service }: { service: typeof emergencyServices[0] }) {
  const Icon = {
    ambulance: () => <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    flame: () => <FlameIcon className="w-7 h-7" />,
    shield: () => <ShieldIcon className="w-7 h-7" />,
    anchor: () => <AnchorIcon className="w-7 h-7" />,
    search: () => <SearchIcon className="w-7 h-7" />,
  }[service.icon] || (() => <PhoneIcon className="w-7 h-7" />);

  return (
    <Card variant="default" padding="lg" className="text-center h-full group">
      <div className={cn('inline-flex items-center justify-center w-20 h-20 rounded-none mb-6 transition-all duration-100 group-hover:scale-110', `bg-${service.color.replace('#', '')}20`)} style={{ backgroundColor: service.color + '20', color: service.color }}>
        <Icon className="text-[1.5rem]" aria-hidden="true" />
      </div>
      <h3 className="font-display font-bold text-text-default mb-2">{service.shortName}</h3>
      <p className="text-sm text-text-muted mb-4">{service.description}</p>
      <a
        href={`tel:${service.number.replace(/\D/g, '')}`}
        className={cn('btn-nb-primary btn-nb-lg w-full', `bg-${service.color} border-${service.color} text-white hover:bg-white hover:text-${service.color}`)}
        style={{ backgroundColor: service.color, borderColor: service.color }}
        aria-label={`Llamar al ${service.shortName} ${service.number}`}
      >
        <PhoneIcon className="w-5 h-5" aria-hidden="true" />
        <span>{service.number}</span>
      </a>
      {service.available24h && (
        <Badge variant="green" className="mt-4" dot>
          24/7
        </Badge>
      )}
    </Card>
  );
}

function UtilityCard({ service }: { service: typeof utilityServices[0] }) {
  const Icon = {
    phone: () => <PhoneIcon className="w-7 h-7" />,
    zap: () => <ZapIcon className="w-7 h-7" />,
    droplets: () => <DropletsIcon className="w-7 h-7" />,
    building: () => <BuildingIcon className="w-7 h-7" />,
  }[service.icon] || (() => <PhoneIcon className="w-7 h-7" />);

  return (
    <Card variant="default" padding="lg" className="h-full">
      <div className="flex items-start gap-4">
        <div className={cn('flex-shrink-0 w-16 h-16 rounded-none flex items-center justify-center', `bg-${service.color.replace('#', '')}20`)} style={{ backgroundColor: service.color + '20', color: service.color }}>
          <Icon className="text-3xl" aria-hidden="true" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-bold text-text-default mb-2">{service.shortName}</h3>
          <p className="text-sm text-text-muted mb-3">{service.description}</p>
          <a
            href={`tel:${service.number.replace(/\D/g, '')}`}
            className={cn('btn-nb-outline btn-nb-sm', `text-${service.color} border-${service.color} hover:bg-${service.color} hover:text-white`)}
            style={{ color: service.color, borderColor: service.color }}
            aria-label={`Llamar a ${service.shortName} ${service.number}`}
          >
            <PhoneIcon className="w-4 h-4" aria-hidden="true" />
            <span>{service.number}</span>
          </a>
        </div>
      </div>
    </Card>
  );
}

function PasoCard({ paso }: { paso: typeof pasosFronterizos[0] }) {
  const statusConfig = {
    abierto: { label: 'Abierto', color: '#00CC66', icon: () => <CheckCircleIcon className="w-3 h-3" /> },
    cerrado: { label: 'Cerrado', color: '#FF3333', icon: () => <XCircleIcon className="w-3 h-3" /> },
    restringido: { label: 'Restringido', color: '#FF6600', icon: () => <AlertTriangleIcon className="w-3 h-3" /> },
  };
  const status = statusConfig[paso.status];

  return (
    <Card variant="default" padding="lg" className="h-full">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-bold text-text-default mb-2">{paso.name}</h3>
          <p className="text-sm text-text-muted">Hacia {paso.country} · {paso.distanceFromPA}</p>
        </div>
        <Badge variant="white" style={{ backgroundColor: status.color, color: '#FFFFFF' }} dot>
          <status.icon className="w-3 h-3" aria-hidden="true" />
          {status.label}
        </Badge>
      </div>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-text-muted">
          <ClockIcon className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
          <span>{paso.schedule}</span>
        </div>
      </div>

      <div className="space-y-1 mb-4">
        <p className="text-xs font-display font-bold text-text-muted uppercase tracking-wide">Requisitos principales:</p>
        <ul className="space-y-1">
          {paso.requirements.slice(0, 3).map((req, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-text-muted">
              <CheckCircleIcon className="w-4 h-4 flex-shrink-0 mt-0.5 text-nb-green" aria-hidden="true" />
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
        className="btn-nb-outline btn-nb-sm w-full justify-center"
        aria-label={`Contactar complejo fronterizo ${paso.name}`}
      >
        <PhoneIcon className="w-4 h-4" aria-hidden="true" />
        Contactar
      </a>
    </Card>
  );
}

function TransbordadorCard({ trans }: { trans: typeof transbordadores[0] }) {
  return (
    <Card variant="default" padding="lg" className="h-full">
      <h3 className="font-display font-bold text-text-default mb-3">{trans.route}</h3>
      <p className="text-sm text-text-muted mb-4">{trans.company}</p>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-text-muted">
          <ClockIcon className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
          <span>{trans.duration}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-text-muted">
          <MapPinIcon className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
          <span>{trans.frequency}</span>
        </div>
      </div>

      <p className="text-xs text-text-muted mb-4 line-clamp-2">{trans.notes}</p>

      <div className="flex gap-2">
        <a
          href={`tel:${trans.contact.replace(/\D/g, '')}`}
          className="btn-nb-outline btn-nb-sm flex-1 justify-center"
          aria-label={`Llamar a ${trans.company}`}
        >
          <PhoneIcon className="w-4 h-4" aria-hidden="true" />
          Llamar
        </a>
        <a
          href={trans.website}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-nb-blue btn-nb-sm flex-1 justify-center"
          aria-label={`Ver web de ${trans.company}`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
          Web
        </a>
      </div>
    </Card>
  );
}

export function UtilityData() {
  const [clima] = useState(climaInicial);
  const WeatherIcon = weatherIconComponents[clima.icon] || SunIcon;

  return (
    <section id="datos-utiles" className="section-nb" aria-labelledby="datos-utiles-title">
      <div className="container-nb">
        <header className="section-header-nb">
          <h2 id="datos-utiles-title" className="section-title-nb">Datos útiles y emergencias</h2>
          <p className="section-subtitle-nb">
            Información esencial para residentes y visitantes. Números de emergencia, pasos fronterizos, 
            conectividad marítima y clima actual.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-10">
            <section aria-labelledby="emergencias-title">
              <h3 id="emergencias-title" className="text-2xl font-display font-bold text-text-default mb-6 flex items-center gap-2">
                <ShieldIcon className="w-6 h-6 text-nb-black" aria-hidden="true" />
                Teléfonos de emergencia
              </h3>
              <p className="text-sm text-text-muted mb-6">Todos los números son gratuitos y funcionan 24/7. En móviles, tocar para llamar directamente.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {emergencyServices.map((service) => (
                  <EmergencyCard key={service.id} service={service} />
                ))}
              </div>
            </section>

            <section aria-labelledby="utilidad-title">
              <h3 id="utilidad-title" className="text-2xl font-display font-bold text-text-default mb-6 flex items-center gap-2">
                <BuildingIcon className="w-6 h-6 text-nb-blue" aria-hidden="true" />
                Servicios de utilidad pública
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {utilityServices.map((service) => (
                  <UtilityCard key={service.id} service={service} />
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-10">
            <section aria-labelledby="clima-title">
              <h3 id="clima-title" className="text-2xl font-display font-bold text-text-default mb-6 flex items-center gap-2">
                <SunIcon className="w-6 h-6 text-nb-yellow" aria-hidden="true" />
                Clima en Punta Arenas
              </h3>
              <Card variant="colored" padding="xl" className="text-center" accentColor={clima.icon === 'sun' ? '#FF6600' : clima.icon.includes('rain') ? '#0066FF' : '#6633FF'}>
                <div className="flex items-center justify-center gap-6 mb-6">
                  <WeatherIcon className="w-20 h-20 text-nb-blue" aria-hidden="true" />
                  <div className="text-left">
                    <p className="text-5xl font-display font-bold text-text-default">{clima.temperature}°C</p>
                    <p className="text-text-muted capitalize">{clima.condition}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-white nb-border p-4">
                    <p className="text-sm text-text-muted">Viento</p>
                    <p className="font-display font-bold text-text-default">{clima.wind}</p>
                  </div>
                  <div className="bg-white nb-border p-4">
                    <p className="text-sm text-text-muted">Humedad</p>
                    <p className="font-display font-bold text-text-default">{clima.humidity}%</p>
                  </div>
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  {clima.forecast.slice(0, 5).map((day, i) => {
                    const DayIcon = weatherIconComponents[day.icon] || SunIcon;
                    return (
                      <div key={i} className="bg-white nb-border p-4 min-w-[80px] text-center">
                        <p className="text-xs font-display font-bold text-text-muted uppercase tracking-wide">{day.day}</p>
                        <DayIcon className="w-7 h-7 mx-auto my-2 text-nb-blue" aria-hidden="true" />
                        <p className="text-sm font-display font-bold text-text-default">{day.max}°/{day.min}°</p>
                      </div>
                    );
                  })}
                </div>
                <p className="text-xs text-text-light mt-4">Actualizado: {new Date(clima.updatedAt).toLocaleString('es-CL')}</p>
              </Card>
            </section>

            <section aria-labelledby="pasos-title">
              <h3 id="pasos-title" className="text-2xl font-display font-bold text-text-default mb-6 flex items-center gap-2">
                <MapPinIcon className="w-6 h-6 text-nb-black" aria-hidden="true" />
                Pasos fronterizos a Argentina
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {pasosFronterizos.map((paso) => (
                  <PasoCard key={paso.id} paso={paso} />
                ))}
              </div>
            </section>

            <section aria-labelledby="transbordadores-title">
              <h3 id="transbordadores-title" className="text-2xl font-display font-bold text-text-default mb-6 flex items-center gap-2">
                <AnchorIcon className="w-6 h-6 text-nb-blue" aria-hidden="true" />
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