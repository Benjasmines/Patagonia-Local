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
    // En una implementación real, esto filtraría los resultados
    console.log('Buscando:', searchQuery, 'Categoría:', selectedCategory);
  }, [searchQuery, selectedCategory]);

  const handleQuickSearch = useCallback((category: string) => {
    setSelectedCategory(category);
    setSearchQuery('');
    scrollToElement('directorio');
  }, []);

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1920&q=80"
          alt="Costanera de Punta Arenas con el Estrecho de Magallanes al fondo"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 gradient-hero" />
      </div>

      <div className="relative z-10 container-custom py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-medium mb-8 animate-fade-in">
            <TrendingUp className="w-4 h-4 text-accent-amber" />
            <span>Portal oficial de turismo y comercio de la Patagonia chilena</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold text-white leading-tight mb-6 animate-slide-up">
            Todo lo que buscas en{' '}
            <span className="text-accent-amber">la Patagonia</span>{' '}
            en un solo lugar
          </h1>

          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10 animate-slide-up stagger-1">
            Encuentra restaurantes, hoteles, tours, farmacias, talleres y servicios locales.
            Directorio verificado, guía turística y datos de emergencia para residentes y visitantes.
          </p>

          <form onSubmit={handleSearch} className="animate-slide-up stagger-2" aria-label="Buscador de comercios y servicios">
            <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-modal p-2 md:p-3 max-w-4xl mx-auto">
              <div className="flex flex-col md:flex-row gap-2 md:gap-3">
                <div className="relative flex-1 min-w-0">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-light" aria-hidden="true" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setIsSearchFocused(true)}
                    onBlur={() => setIsSearchFocused(false)}
                    placeholder="¿Qué buscas? Ej: centolla, hotel, farmacia, tour pingüinos..."
                    className="w-full px-4 py-4 pl-12 rounded-xl bg-surface-default border-none text-text-default placeholder-text-light focus:outline-none focus:ring-2 focus:ring-accent-turquoise text-base"
                    aria-label="Búsqueda de comercios y servicios"
                    autoComplete="off"
                  />
                </div>

                <div className="relative min-w-[180px] flex-1 md:flex-none">
                  <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-light" aria-hidden="true" />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-4 py-4 pl-12 pr-10 rounded-xl bg-surface-default border-none text-text-default focus:outline-none focus:ring-2 focus:ring-accent-turquoise appearance-none bg-[url('data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 fill=%27none%27 viewBox=%270 0 24 24%27 stroke-width=%271.5%27 stroke=%27%2364748b%27%3E%3Cpath stroke-linecap=%27round%27 stroke-linejoin=%27round%27 d=%27m19.5 8.25-7.5 7.5-7.5-7.5%27/%3E%3C/svg%3E')] bg-right-3 bg-center"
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
                  className="btn-primary px-8 py-4 text-base font-semibold rounded-xl whitespace-nowrap flex items-center justify-center gap-2 hover:bg-primary-light transition-colors"
                  aria-label="Buscar"
                >
                  <Search className="w-5 h-5" aria-hidden="true" />
                  Buscar
                </button>
              </div>
            </div>
          </form>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 animate-slide-up stagger-3" role="list" aria-label="Búsquedas rápidas populares">
            <span className="text-white/70 text-sm font-medium mr-2 hidden sm:block">Búsquedas rápidas:</span>
            {quickSearchTags.map(({ label, icon: Icon, category }) => (
              <button
                key={label}
                type="button"
                onClick={() => handleQuickSearch(category)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white text-sm font-medium transition-all duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-amber"
                role="listitem"
                aria-label={`Buscar ${label}`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-16 md:mt-24 grid grid-cols-3 gap-6 md:gap-8 max-w-4xl mx-auto animate-slide-up stagger-4">
          <div className="text-center p-4">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-white/10 backdrop-blur-sm text-accent-amber mb-3">
              <Star className="w-7 h-7" />
            </div>
            <p className="text-3xl md:text-4xl font-display font-bold text-white">470+</p>
            <p className="text-white/80 text-sm mt-1">Comercios registrados</p>
          </div>
          <div className="text-center p-4">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-white/10 backdrop-blur-sm text-accent-turquoise mb-3">
              <MapPin className="w-7 h-7" />
            </div>
            <p className="text-3xl md:text-4xl font-display font-bold text-white">8</p>
            <p className="text-white/80 text-sm mt-1">Categorías principales</p>
          </div>
          <div className="text-center p-4">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-white/10 backdrop-blur-sm text-green-400 mb-3">
              <Heart className="w-7 h-7" />
            </div>
            <p className="text-3xl md:text-4xl font-display font-bold text-white">100%</p>
            <p className="text-white/80 text-sm mt-1">Verificados y actualizados</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
        <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}