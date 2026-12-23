'use client';

import type { Hobby } from '@/features/hobby/constants/hobbies';
import { HobbyCard } from '@/features/hobby/components/hobby-card';
import { Frown } from 'lucide-react';

interface HobbyGridProps {
  hobbies: Hobby[];
  selectedCategory: string;
  onBookmarkToggle?: (id: string, isBookmarked: boolean) => void;
}

export function HobbyGrid({
  hobbies,
  selectedCategory,
  onBookmarkToggle,
}: HobbyGridProps) {
  const filteredHobbies =
    selectedCategory === 'all'
      ? hobbies
      : hobbies.filter((hobby) => hobby.category === selectedCategory);

  if (filteredHobbies.length === 0) {
    return (
      <div className="text-center py-12">
        <Frown className="mx-auto h-12 w-12 text-gray-400 mb-4" />
        <h3 className="text-lg font-medium text-neutral-dark mb-2">
          {selectedCategory !== 'all'
            ? '해당 카테고리의 취미가 없습니다'
            : '취미를 찾을 수 없습니다'}
        </h3>
        <p className="text-gray-500">
          {selectedCategory !== 'all'
            ? '다른 카테고리를 선택해보세요.'
            : '잠시 후 다시 시도해주세요.'}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {filteredHobbies.map((hobby) => (
        <HobbyCard
          key={hobby.id}
          {...hobby}
          onBookmarkToggle={onBookmarkToggle}
        />
      ))}
    </div>
  );
}