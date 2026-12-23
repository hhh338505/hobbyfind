'use client';

import { Button } from '@/components/ui/button';
import { FILTER_TABS } from '@/features/hobby/constants/categories';
import { cn } from '@/lib/utils';

interface CategoryFilterProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export function CategoryFilter({
  selectedCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-1 px-1">
      {FILTER_TABS.map((category) => (
        <Button
          key={category.id}
          variant={selectedCategory === category.id ? 'default' : 'outline'}
          size="sm"
          onClick={() => onCategoryChange(category.id)}
          className={cn(
            'shrink-0 rounded-full px-4 py-2 transition-all duration-200',
            selectedCategory === category.id
              ? 'bg-brand-red text-white border-brand-red hover:bg-brand-red/90'
              : 'border-border-gray text-neutral-dark hover:bg-neutral-light',
          )}
        >
          {category.name}
        </Button>
      ))}
    </div>
  );
}