'use client';

import { cn, scrollToElement } from '@/utils/helpers';
import { categories } from '@/data/categories';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { getComerciosCountByCategory } from '@/data/comercios';
import { UtensilsIcon, BedIcon, CompassIcon, ShoppingBagIcon, HeartPulseIcon, WrenchIcon, HammerIcon, BriefcaseIcon, StarIcon } from '@/components/ui/Icons';

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  utensils: UtensilsIcon,
  bed: BedIcon,
  compass: CompassIcon,
  'shopping-bag': ShoppingBagIcon,
  'heart-pulse': HeartPulseIcon,
  wrench: WrenchIcon,
  hammer: HammerIcon,
  briefcase: BriefcaseIcon,
};

interface CategoryCardProps {
  category: typeof categories[0];
  index: number;
  onClick: (categoryId: string) => void;
}

function CategoryCard({ category, index, onClick }: CategoryCardProps) {
  const counts = getComerciosCountByCategory();
  const count = counts[category.id] || category.count;
  const Icon = categoryIcons[category.icon] || UtensilsIcon;

  return (
    <Card
      variant="interactive"
      padding="lg"
      className={cn(
        'flex flex-col items-center text-center h-full group',
        category.featured && 'border-nb-yellow'
      )}
      onClick={() => onClick(category.id)}
      onKeyDown={(e) => e.key === 'Enter' && onClick(category.id)}
      tabIndex={0}
      role="button"
      aria-label={`Explorar ${category.name} (${count} comercios)`}
    >
      <div
        className={cn(
          'inline-flex items-center justify-center w-20 h-20 rounded-none mb-6 transition-all duration-100 group-hover:scale-110',
          `bg-${category.color.replace('#', '')}20`
        )}
        style={{ backgroundColor: category.color + '20', color: category.color }}
      >
        <Icon className="w-8 h-8" aria-hidden="true" />
      </div>

      <div className="flex-1 flex flex-col">
        <h3 className="text-xl font-display font-bold text-text-default mb-2 group-hover:text-nb-blue transition-colors duration-100">
          {category.name}
        </h3>
        <p className="text-sm text-text-muted mb-4 line-clamp-2 flex-1">
          {category.description}
        </p>
        <div className="flex items-center justify-center gap-2">
          <Badge variant="yellow" className="font-bold">
            {count} comercios
          </Badge>
          {category.featured && (
            <Badge variant="black" className="text-xs">
              <StarIcon className="w-3 h-3 mr-1" aria-hidden="true" />
              Destacado
            </Badge>
          )}
        </div>
      </div>
    </Card>
  );
}

export function Categories() {
  const handleCategoryClick = (categoryId: string) => {
    scrollToElement('directorio');
  };

  return (
    <section id="categorias" className="section-nb bg-nb-gray" aria-labelledby="categorias-title">
      <div className="container-nb">
        <header className="section-header-nb">
          <h2 id="categorias-title" className="section-title-nb">Explora por categorías</h2>
          <p className="section-subtitle-nb">
            Encuentra exactamente lo que necesitas en nuestras 8 categorías principales.
            Cada comercio está verificado y actualizado regularmente.
          </p>
        </header>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6" role="list" aria-label="Categorías de comercios">
          {categories.map((category, index) => (
            <CategoryCard
              key={category.id}
              category={category}
              index={index}
              onClick={handleCategoryClick}
            />
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-text-muted mb-6">
            ¿No encuentras tu rubro? Tenemos más de 20 subcategorías disponibles en el directorio completo.
          </p>
          <Button variant="outline" onClick={() => scrollToElement('directorio')} className="btn-nb-lg">
            Ver directorio completo
          </Button>
        </div>
      </div>
    </section>
  );
}