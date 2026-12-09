'use client';

import { useState, useCallback } from 'react';
import { cn, scrollToElement } from '@/utils/helpers';
import { Button } from '@/components/ui/Button';
import { Input, Select } from '@/components/ui/Input';
import { categories } from '@/data/categories';
import { SearchIcon, MapPinIcon, FilterIcon, TrendingUpIcon, StarIcon, HeartIcon, CoffeeIcon, BedIcon, CompassIcon, ShoppingBagIcon } from '@/components/ui/Icons';

const quickSearchTags = [
  { label: 'Restaurantes', icon: CoffeeIcon, category: 'gastronomia' },
  { label: 'Hoteles', icon: BedIcon, category: 'alojamiento' },
  { label: 'Farmacias', icon: HeartIcon, category: 'salud' },
  { label: 'Tours', icon: CompassIcon, category: 'turismo' },
  { label: 'Talleres', icon: FilterIcon, category: 'automotriz' },
  { label: 'Cafeterías', icon: CoffeeIcon, category: 'gastronomia' },
];

export function Hero() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    scrollToElement('directorio');
  }, [searchQuery, selectedCategory]);

  const handleQuickSearch = useCallback((category: string) => {
    setSelectedCategory(category);
    setSearchQuery('');
    scrollToElement('directorio');
  }, []);

  return (
    <section id="inicio" className="section-nb relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-nb-black">
      <div className="absolute inset-0 bg-pattern-diagonal opacity-[0.02]" aria-hidden="true" />
      
      <div className="relative z-10 container-nb py-12 md:py-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-none border-2 border-nb-yellow bg-nb-yellow text-nb-black font-display font-bold text-sm mb-8 animate-nb-pop">
            <TrendingUpIcon className="w-4 h-4" aria-hidden="true" />
            <span>Portal oficial Patagonia</span>
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-white leading-[1.1] mb-6 animate-nb-slide stagger-1">
            Todo lo que buscas en{' '}
            <span className="text-nb-yellow">la Patagonia</span>{' '}
            en un solo lugar
          </h1>

          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 animate-nb-slide stagger-2">
            Directorio verificado, guía turística y datos de emergencia para residentes y visitantes.
          </p>

          <form onSubmit={handleSearch} className="animate-nb-slide stagger-3" aria-label="Buscador">
            <div className="bg-white border-4 border-nb-black p-3 md:p-4 max-w-4xl mx-auto nb-shadow-xl">
              <div className="flex flex-col md:flex-row gap-3 md:gap-4">
                <div className="relative flex-1 min-w-0">
                  <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-light" aria-hidden="true" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="¿Qué buscas? Ej: centolla, hotel, farmacia, tour..."
                    className="input-nb pl-12 text-base bg-white"
                    aria-label="Búsqueda"
                    autoComplete="off"
                  />
                </div>

                <div className="relative min-w-[180px] flex-1 md:flex-none">
                  <FilterIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-light" aria-hidden="true" />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="select-nb pl-12 pr-10 text-base bg-white"
                    aria-label="Categoría"
                  >
                    <option value="">Todas las categorías</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="btn-nb-primary px-8 py-4 text-base font-display font-bold whitespace-nowrap flex items-center justify-center gap-2"
                  aria-label="Buscar"
                >
                  <SearchIcon className="w-5 h-5" aria-hidden="true" />
                  Buscar
                </button>
              </div>
            </div>
          </form>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-2 animate-nb-slide stagger-4" role="list" aria-label="Búsquedas rápidas">
            <span className="text-white/70 text-sm font-display font-bold uppercase tracking-wide mr-2 hidden sm:block">Rápido:</span>
            {quickSearchTags.map(({ label, icon: Icon, category }) => (
              <button
                key={label}
                type="button"
                onClick={() => handleQuickSearch(category)}
                className="tag-nb text-white bg-nb-black border-nb-white hover:bg-nb-white hover:text-nb-black"
                role="listitem"
                aria-label={`Buscar ${label}`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 md:mt-16 grid grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto animate-nb-slide stagger-5">
          <div className="text-center p-6 bg-white/5 backdrop-blur-sm border-2 border-white/20">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-none border-4 border-nb-yellow bg-nb-yellow mb-4 mx-auto">
              <StarIcon className="w-8 h-8 text-nb-black" />
            </div>
            <p className="text-3xl md:text-4xl font-display font-bold text-white">470+</p>
            <p className="text-white/70 text-sm mt-2">Comercios</p>
          </div>
          <div className="text-center p-6 bg-white/5 backdrop-blur-sm border-2 border-white/20">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-none border-4 border-nb-blue bg-nb-blue mb-4 mx-auto">
              <MapPinIcon className="w-8 h-8 text-white" />
            </div>
            <p className="text-3xl md:text-4xl font-display font-bold text-white">8</p>
            <p className="text-white/70 text-sm mt-2">Categorías</p>
          </div>
          <div className="text-center p-6 bg-white/5 backdrop-blur-sm border-2 border-white/20">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-none border-4 border-nb-green bg-nb-green mb-4 mx-auto">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-3xl md:text-4xl font-display font-bold text-white">100%</p>
            <p className="text-white/70 text-sm mt-2">Verificados</p>
          </div>
        </div>
      </div>
    </section>
  );
}