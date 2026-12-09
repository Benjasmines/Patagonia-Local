'use client';

import { useState, useEffect } from 'react';
import { Menu, X, MapPin, Building2 } from 'lucide-react';
import { cn, scrollToElement } from '@/utils/helpers';
import { Button } from '@/components/ui/Button';

const navLinks = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#directorio', label: 'Directorio' },
  { href: '#turismo', label: 'Turismo' },
  { href: '#datos-utiles', label: 'Datos Útiles' },
  { href: '#anunciate', label: 'Anúnciate' },
];

function NavLink({ href, label, className, onClick }: { 
  href: string; 
  label: string; 
  className?: string; 
  onClick: () => void;
}) {
  return (
    <a
      href={href}
      className={cn('font-display font-bold text-sm uppercase tracking-wide text-text-default hover:text-nb-blue transition-colors duration-100', className)}
      onClick={(e) => {
        e.preventDefault();
        onClick();
      }}
    >
      {label}
    </a>
  );
}

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    if (href.startsWith('#')) {
      scrollToElement(href.slice(1));
    }
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-40 transition-all duration-100',
        isScrolled
          ? 'bg-white border-b-4 border-nb-black nb-shadow-lg'
          : 'bg-white/95 backdrop-blur-sm'
      )}
    >
      <nav className="container-nb" aria-label="Navegación principal">
        <div className="flex items-center justify-between h-16 md:h-20">
          <NavLink
            href="#inicio"
            label={
              <>
                <svg className="w-8 h-8 text-nb-black" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                  <rect x="2" y="2" width="28" height="28" stroke="currentColor" strokeWidth="3" rx="0"/>
                  <path d="M16 6v20M6 16h20" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                  <circle cx="16" cy="16" r="5" fill="currentColor"/>
                </svg>
                <span className="hidden sm:block">Patagonia Local</span>
                <span className="sm:hidden">PL</span>
              </>
            }
            className="flex items-center gap-2 font-display font-bold text-xl md:text-2xl"
            onClick={() => handleNavClick('#inicio')}
            aria-label="Patagonia Local - Inicio"
          />

          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                href={link.href}
                label={link.label}
                onClick={() => handleNavClick(link.href)}
              />
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={() => handleNavClick('#anunciate')}>
              <MapPin className="w-4 h-4" />
              <span>Mi ubicación</span>
            </Button>
            <Button variant="yellow" size="md" onClick={() => handleNavClick('#anunciate')}>
              <Building2 className="w-4 h-4" />
              Publica tu Negocio
            </Button>
          </div>

          <button
            className="md:hidden p-3 rounded-none border-2 border-nb-black text-text-muted hover:bg-nb-black hover:text-nb-white transition-all duration-100"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <div
          id="mobile-menu"
          className={cn(
            'md:hidden overflow-hidden transition-all duration-200 border-t-4 border-nb-black bg-white nb-shadow-lg',
            isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          )}
          aria-hidden={!isMobileMenuOpen}
        >
          <div className="py-6 space-y-4 px-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                href={link.href}
                label={link.label}
                className="block px-4 py-4 rounded-none text-base font-display font-bold uppercase tracking-wide"
                onClick={() => handleNavClick(link.href)}
              />
            ))}
            <div className="pt-4 border-t-2 border-nb-black flex flex-col gap-3">
              <Button variant="outline" className="w-full justify-start" onClick={() => handleNavClick('#anunciate')}>
                <MapPin className="w-4 h-4" />
                Mi ubicación
              </Button>
              <Button variant="yellow" className="w-full justify-start" onClick={() => handleNavClick('#anunciate')}>
                <Building2 className="w-4 h-4" />
                Publica tu Negocio
              </Button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}