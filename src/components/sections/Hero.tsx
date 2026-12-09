'use client';

import { useState, useCallback } from 'react';
import { Search, MapPin, Filter, TrendingUp, Star, Heart, Coffee, Bed, Compass, ShoppingBag } from 'lucide-react';
import { cn, scrollToElement } from '@/utils/helpers';
import { Button } from '@/components/ui/Button';
import { Input, Select } from '@/components/ui/Input';
import { categories } from '@/data/categories';

const quickSearchTags = [
  { label: 'Restaurantes', icon: Coffee, category: 'gastronomia' },
  { label: 'Hoteles', icon: Bed, category: 'alojamiento' },
  { label: 'Farmacias de turno', icon: Heart, category: 'salud' },
  { label: 'Tours', icon: Compass, category: 'turismo' },
  { label: 'Talleres', icon: Filter, category: 'automotriz' },
  { label: 'Cafeterías', icon: Coffee, category: 'gastronomia' },
];

export function Hero() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    scrollToElement('directorio');
    console.log('Buscando:', searchQuery, 'Categoría:', selectedCategory);
  }, [searchQuery, selectedCategory]);

  const handleQuickSearch = useCallback((category: string) => {
    setSelectedCategory(category);
    setSearchQuery('');
    scrollToElement('directorio');
  }, []);

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden noise-overlay">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1920&q=80"
          alt="Costanera de Punta Arenas con el Estrecho de Magallanes al fondo"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10 container-nb py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-none border-2 border-nb-yellow bg-nb-yellow text-nb-black font-display font-bold text-sm mb-10 animate-nb-pop">
            <TrendingUp className="w-4 h-4" aria-hidden="true" />
            <span>Portal oficial de turismo y comercio de la Patagonia chilena</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold text-white leading-[1.1] mb-8 animate-nb-slide stagger-1">
            Todo lo que buscas en{' '}
            <span className="text-nb-yellow">la Patagonia</span>{' '}
            en un solo lugar
          </h1>

          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-12 animate-nb-slide stagger-2">
            Encuentra restaurantes, hoteles, tours, farmacias, talleres y servicios locales.
            Directorio verificado, guía turística y datos de emergencia para residentes y visitantes.
          </p>

          <form onSubmit={handleSearch} className="animate-nb-slide stagger-3" aria-label="Buscador de comercios y servicios">
            <div className="bg-white border-4 border-nb-black p-3 md:p-4 max-w-4xl mx-auto nb-shadow-xl">
              <div className="flex flex-col md:flex-row gap-3 md:gap-4">
                <div className="relative flex-1 min-w-0">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-text-light" aria-hidden="true" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setIsSearchFocused(true)}
                    onBlur={() => setIsSearchFocused(false)}
                    placeholder="¿Qué buscas? Ej: centolla, hotel, farmacia, tour pingüinos..."
                    className="input-nb pl-12 text-base bg-white"
                    aria-label="Búsqueda de comercios y servicios"
                    autoComplete="off"
                  />
                </div>

                <div className="relative min-w-[180px] flex-1 md:flex-none">
                  <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-text-light" aria-hidden="true" />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="select-nb pl-12 pr-10 text-base bg-white"
                    aria-label="Filtrar por categoría"
                  >
                    <option value="">Todas las categorías</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="btn-nb-primary px-8 py-4 text-base font-display font-bold whitespace-nowrap flex items-center justify-center gap-2"
                  aria-label="Buscar"
                >
                  <Search className="w-6 h-6" aria-hidden="true" />
                  Buscar
                </button>
              </div>
            </div>
          </form>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-2 animate-nb-slide stagger-4" role="list" aria-label="Búsquedas rápidas populares">
            <span className="text-white/70 text-sm font-display font-bold uppercase tracking-wide mr-2 hidden sm:block">Búsquedas rápidas:</span>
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

        <div className="mt-16 md:mt-24 grid grid-cols-3 gap-6 md:gap-8 max-w-4xl mx-auto animate-nb-slide stagger-5">
          <div className="text-center p-6 bg-white/10 backdrop-blur-sm border-2 border-white/20">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-none border-4 border-nb-yellow bg-nb-yellow mb-4 mx-auto">
              <Star className="w-8 h-8 text-nb-black" />
            </div>
            <p className="text-3xl md:text-4xl font-display font-bold text-white">470+</p>
            <p className="text-white/80 text-sm mt-2">Comercios registrados</p>
          </div>
          <div className="text-center p-6 bg-white/10 backdrop-blur-sm border-2 border-white/20">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-none border-4 border-nb-blue bg-nb-blue mb-4 mx-auto">
              <MapPin className="w-8 h-8 text-white" />
            </div>
            <p className="text-3xl md:text-4xl font-display font-bold text-white">8</p>
            <p className="text-white/80 text-sm mt-2">Categorías principales</p>
          </div>
          <div className="text-center p-6 bg-white/10 backdrop-blur-sm border-2 border-white/20">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-none border-4 border-nb-green bg-nb-green mb-4 mx-auto">
              <Star className="w-8 h-8 text-white" />
            </div>
            <p className="text-3xl md:text-4xl font-display font-bold text-white">100%</p>
            <p className="text-white/80 text-sm mt-2">Verificados y actualizados</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-nb-slide stagger-6" aria-hidden="true">
        <svg className="w-8 h-8 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}