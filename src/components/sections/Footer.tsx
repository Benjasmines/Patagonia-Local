'use client';

import { MapPinIcon, PhoneIcon, MailIcon, FacebookIcon, InstagramIcon, TwitterIcon, YoutubeIcon, ArrowUpIcon, HeartIcon, ShieldIcon, GlobeIcon, StarIcon } from '@/components/ui/Icons';
import { cn } from '@/utils/helpers';
import { categories } from '@/data/categories';

const footerLinks = {
  portal: [
    { label: 'Quiénes somos', href: '#' },
    { label: 'Cómo funciona', href: '#' },
    { label: 'Términos y condiciones', href: '#' },
    { label: 'Política de privacidad', href: '#' },
    { label: 'Cookies', href: '#' },
    { label: 'Prensa y medios', href: '#' },
  ],
  categorias: categories.map(c => ({ label: c.name, href: `#directorio?cat=${c.id}` })),
  ciudadano: [
    { label: 'Municipalidad de Punta Arenas', href: 'https://puntaarenas.cl', external: true },
    { label: 'Gobierno Regional Magallanes', href: 'https://goremagallanes.cl', external: true },
    { label: 'SERNATUR Magallanes', href: 'https://sernatur.cl/magallanes', external: true },
    { label: 'CONAF Parques Nacionales', href: 'https://conaf.cl', external: true },
    { label: 'Armada de Chile - Gobernación Marítima', href: 'https://armada.cl', external: true },
    { label: 'Carabineros de Chile', href: 'https://carabineros.cl', external: true },
  ],
};

export function Footer() {
  const currentYear = 2024;

  return (
    <footer className="bg-nb-black text-white" role="contentinfo">
      <div className="container-nb py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 mb-10">
          <div className="lg:col-span-1 space-y-5">
            <div className="flex items-center gap-2">
              <span className="text-3xl" aria-hidden="true">🧭</span>
              <span className="font-display font-bold text-xl">Patagonia Local</span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              El portal regional de la Patagonia chilena. Conectamos residentes y visitantes 
              con los mejores comercios, servicios y atractivos turísticos de la región.
            </p>
            <div className="flex items-center gap-2 text-white/60 text-xs">
              <HeartIcon className="w-4 h-4 text-nb-yellow" aria-hidden="true" />
              <span>Hecho en Magallanes</span>
            </div>
            <div className="flex gap-3">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-none border-2 border-nb-white text-white/70 hover:bg-nb-white hover:text-nb-black transition-all duration-100" aria-label="Facebook">
                <FacebookIcon className="w-5 h-5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-none border-2 border-nb-white text-white/70 hover:bg-nb-white hover:text-nb-black transition-all duration-100" aria-label="Instagram">
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-none border-2 border-nb-white text-white/70 hover:bg-nb-white hover:text-nb-black transition-all duration-100" aria-label="Twitter/X">
                <TwitterIcon className="w-5 h-5" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-none border-2 border-nb-white text-white/70 hover:bg-nb-white hover:text-nb-black transition-all duration-100" aria-label="YouTube">
                <YoutubeIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          <nav aria-label="Enlaces del portal">
            <h3 className="font-display font-bold text-white mb-4">El Portal</h3>
            <ul className="space-y-3">
              {footerLinks.portal.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-white/70 hover:text-nb-yellow transition-colors duration-100 font-medium">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Categorías principales">
            <h3 className="font-display font-bold text-white mb-4">Categorías principales</h3>
            <ul className="space-y-3">
              {footerLinks.categorias.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-white/70 hover:text-nb-yellow transition-colors duration-100 font-medium">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-6">
            <div>
              <h3 className="font-display font-bold text-white mb-4">Contacto comercial</h3>
              <ul className="space-y-3 text-white/70 text-sm">
                <li className="flex items-center gap-3">
                  <MailIcon className="w-5 h-5 flex-shrink-0 text-nb-blue" aria-hidden="true" />
                  <a href="mailto:comercios@patagonalocal.cl" className="hover:text-nb-yellow transition-colors duration-100">comercios@patagonalocal.cl</a>
                </li>
                <li className="flex items-center gap-3">
                  <PhoneIcon className="w-5 h-5 flex-shrink-0 text-nb-blue" aria-hidden="true" />
                  <a href="tel:+56612223344" className="hover:text-nb-yellow transition-colors duration-100">+56 61 222 3344</a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPinIcon className="w-5 h-5 flex-shrink-0 mt-0.5 text-nb-blue" aria-hidden="true" />
                  <span>Av. Colón 1240, Of. 501<br />Punta Arenas, Chile</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-display font-bold text-white mb-4">Enlaces de interés ciudadano</h3>
              <ul className="space-y-3">
                {footerLinks.ciudadano.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      className="text-white/70 hover:text-nb-yellow transition-colors duration-100 font-medium flex items-center gap-1"
                    >
                      {link.label}
                      {link.external && <GlobeIcon className="w-3 h-3" aria-hidden="true" />}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t-2 border-nb-white/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/50 text-sm">
              © 2024 Patagonia Local. Todos los derechos reservados.
            </p>
            <div className="flex items-center gap-6 text-white/50 text-sm">
              <a href="#" className="hover:text-nb-yellow transition-colors duration-100">Términos de uso</a>
              <a href="#" className="hover:text-nb-yellow transition-colors duration-100">Privacidad</a>
              <a href="#" className="hover:text-nb-yellow transition-colors duration-100">Cookies</a>
              <a href="#" className="hover:text-nb-yellow transition-colors duration-100">Accesibilidad</a>
            </div>
            <div className="flex items-center gap-2 text-white/50 text-xs">
              <ShieldIcon className="w-4 h-4" aria-hidden="true" />
              <span>Sitio seguro HTTPS</span>
              <StarIcon className="w-4 h-4 text-nb-yellow" aria-hidden="true" />
              <span>Portal verificado</span>
            </div>
          </div>
        </div>

        <a
          href="#inicio"
          className="fixed bottom-6 right-6 z-30 w-12 h-12 rounded-none border-2 border-nb-white bg-nb-black text-white flex items-center justify-center nb-shadow-xl hover:bg-nb-white hover:text-nb-black transition-all duration-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-nb-yellow"
          aria-label="Volver al inicio"
        >
          <ArrowUpIcon className="w-6 h-6" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}