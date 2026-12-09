'use client';

import { useState } from 'react';
import { cn, scrollToElement } from '@/utils/helpers';
import { categories } from '@/data/categories';
import { getComerciosCountByCategory } from '@/data/comercios';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  utensils: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  bed: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 13.128C3 12.974 3.105 12.836 3.25 12.821C4.424 12.776 5.48 12.666 6.5 12.487V9.75a2.25 2.25 0 00-2.25-2.25H2.25A2.25 2.25 0 000 9.75v9.672C0 20.723.854 21.5 2 21.5h20c1.146 0 2-.777 2-2.172V12.487c1.02.179 2.076.289 3.25.334 1.146.038 1.25-.723 1.25-1.853V9.75a2.25 2.25 0 00-2.25-2.25H8.25c-.911 0-1.733.686-1.875 1.59L5.55 9.535c-.29.604-.788 1.152-1.425 1.593V9.75a2.25 2.25 0 00-2.25-2.25H3.75A2.25 2.25 0 001.5 9.75v5.25c0 1.128.928 2.05 2.05 2.05h.25c.064 0 .126-.012.188-.034Z" /></svg>,
  compass: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 18.657A8 8 0 016.343 7.343m11.314 11.314A8 8 0 016.343 7.343m0 0l7.071 7.071M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  'shopping-bag': () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>,
  'heart-pulse': () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12.318 3.272a.5.5 0 01.364 0l2.322 2.322a4.5 4.5 0 010 6.364L12.379 20.73a.5.5 0 01-.748 0L8.43 18.59a4.5 4.5 0 010-6.364L12.318 3.272zM11.89 5.121a3.5 3.5 0 000 4.958L8.28 15.28a2.5 2.5 0 103.22 3.22l3.61-3.61a3.5 3.5 0 000-4.959l-3.61-3.61a2.5 2.5 0 00-3.22 0z" /></svg>,
  wrench: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.75 9.091a3 3 0 014.243 0l3.75 3.75a3 3 0 010 4.242l-3.75 3.75a3 3 0 01-4.243 0l-3.75-3.75a3 3 0 010-4.242l3.75-3.75zM7 17.071A9 9 0 1020.929 3.071M9.75 9.75l3 3" /></svg>,
  hammer: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .832-.668 1.5-1.5 1.5S6.75 10.582 6.75 9.75 7.418 8.25 8.25 8.25 9.75 8.918 9.75 9.75zM12 6.75h.008v.008H12V6.75z" /></svg>,
  briefcase: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
};

interface CategoryCardProps {
  category: typeof categories[0];
  index: number;
  onClick: (categoryId: string) => void;
}

function CategoryCard({ category, index, onClick }: CategoryCardProps) {
  const counts = getComerciosCountByCategory();
  const count = counts[category.id] || category.count;
  const Icon = categoryIcons[category.icon] || categoryIcons.utensils;

  return (
    <Card
      variant="interactive"
      padding="md"
      className={cn(
        'flex flex-col items-center text-center h-full group',
        category.featured && 'border-accent-amber/30'
      )}
      onClick={() => onClick(category.id)}
      onKeyDown={(e) => e.key === 'Enter' && onClick(category.id)}
      tabIndex={0}
      role="button"
      aria-label={`Explorar ${category.name} (${count} comercios)`}
    >
      <div
        className={cn(
          'inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 transition-all duration-normal group-hover:scale-110',
          category.bgColor
        )}
        style={{ backgroundColor: category.bgColor }}
      >
        <Icon className={cn('text-[1.25rem]', category.color)} aria-hidden="true" />
      </div>

      <div className="flex-1 flex flex-col">
        <h3 className="text-lg font-semibold text-text-default mb-1 group-hover:text-primary-default transition-colors">
          {category.name}
        </h3>
        <p className="text-sm text-text-muted mb-3 line-clamp-2 flex-1">
          {category.description}
        </p>
        <div className="flex items-center justify-center gap-2">
          <Badge variant="amber" className="font-semibold">
            {count} comercios
          </Badge>
          {category.featured && (
            <Badge variant="featured" className="text-xs">
              Destacado
            </Badge>
          )}
        </div>
      </div>
    </Card>
  );
}

export function Categories() {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  const handleCategoryClick = (categoryId: string) => {
    scrollToElement('directorio');
    // En implementación real, filtraría por categoría
    console.log('Filtrar por categoría:', categoryId);
  };

  return (
    <section id="categorias" className="section bg-surface-muted" aria-labelledby="categorias-title">
      <div className="container-custom">
        <header className="section-header">
          <h2 id="categorias-title" className="section-title">Explora por categorías</h2>
          <p className="section-subtitle">
            Encuentra exactamente lo que necesitas en nuestras 8 categorías principales.
            Cada comercio está verificado y actualizado regularmente.
          </p>
        </header>

        <div className="grid-responsive" role="list" aria-label="Categorías de comercios">
          {categories.map((category, index) => (
            <CategoryCard
              key={category.id}
              category={category}
              index={index}
              onClick={handleCategoryClick}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-text-muted mb-4">
            ¿No encuentras tu rubro? Tenemos más de 20 subcategorías disponibles en el directorio completo.
          </p>
          <button
            onClick={() => scrollToElement('directorio')}
            className="btn-outline inline-flex items-center gap-2"
          >
            Ver directorio completo
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}