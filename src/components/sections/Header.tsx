'use client';

import { useState, useEffect } from 'react';
import { Menu, X, MapPin, Building2 } from 'lucide-react';
import { cn, scrollToElement } from '@/utils/helpers';
import { Button } from '@/components/ui/Button';

const navLinks = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#directorio', label: 'Directorio' },
  { href: '#turismo', label: 'Turismo y Panoramas' },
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
      className={className}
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
        'fixed top-0 left-0 right-0 z-40 transition-all duration-normal',
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-card border-b border-surface-border'
          : 'bg-transparent'
      )}
    >
      <nav className="container-custom" aria-label="Navegación principal">
        <div className="flex items-center justify-between h-16 md:h-20">
          <NavLink
            href="#inicio"
            label={
              <>
                <svg className="w-8 h-8 text-accent-turquoise" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                  <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2" opacity="0.2"/>
                  <path d="M16 6v20M6 16h20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                  <circle cx="16" cy="16" r="4" fill="currentColor"/>
                </svg>
                <span className="hidden sm:block">Patagonia Local</span>
                <span className="sm:hidden">PL</span>
              </>
            }
            className="flex items-center gap-2 text-primary-default font-display font-bold text-xl md:text-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-turquoise rounded-lg"
            onClick={() => handleNavClick('#inicio')}
            aria-label="Patagonia Local - Inicio"
          />

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                href={link.href}
                label={link.label}
                className="text-sm font-medium text-text-muted hover:text-primary-default transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-turquoise rounded-lg px-2 py-1"
                onClick={() => handleNavClick(link.href)}
              />
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => handleNavClick('#anunciate')}>
              <MapPin className="w-4 h-4" />
              <span>Mi ubicación</span>
            </Button>
            <Button variant="accent" size="md" onClick={() => handleNavClick('#anunciate')}>
              <Building2 className="w-4 h-4" />
              Publica tu Negocio
            </Button>
          </div>

          <button
            className="md:hidden p-2 rounded-xl text-text-muted hover:text-text-default hover:bg-surface-muted transition-colors"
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
            'md:hidden overflow-hidden transition-all duration-300 ease-in-out border-t border-surface-border bg-white',
            isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          )}
          aria-hidden={!isMobileMenuOpen}
        >
          <div className="py-4 space-y-2 px-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                href={link.href}
                label={link.label}
                className="block px-4 py-3 rounded-xl text-base font-medium text-text-default hover:bg-surface-muted hover:text-primary-default transition-colors"
                onClick={() => handleNavClick(link.href)}
              />
            ))}
            <div className="pt-4 border-t border-surface-border flex flex-col gap-3">
              <Button variant="outline" className="w-full justify-start" onClick={() => handleNavClick('#anunciate')}>
                <MapPin className="w-4 h-4" />
                Mi ubicación
              </Button>
              <Button variant="accent" className="w-full justify-start" onClick={() => handleNavClick('#anunciate')}>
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