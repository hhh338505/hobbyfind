'use client';

import { useState } from 'react';
import { Topbar } from '@/features/layout/components/topbar';
import { HeroSection } from '@/components/layout/hero-section';
import { CategoryFilter } from '@/features/hobby/components/category-filter';
import { HobbyGrid } from '@/features/hobby/components/hobby-grid';
import { hobbies } from '@/features/hobby/constants/hobbies';

export function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  return (
    <div className="min-h-screen bg-neutral-light">
      <Topbar />

      <div className="pt-16">
        <HeroSection />

        <main id="hobbies" className="py-16">
          <div className="container mx-auto px-4">
            <section className="mb-12">
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-neutral-dark mb-4">
                  카테고리별 취미 탐색
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  관심 있는 카테고리를 선택하여 다양한 취미를 발견해보세요
                </p>
              </div>
              <CategoryFilter
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
              />
            </section>

            <section>
              <HobbyGrid
                hobbies={hobbies}
                selectedCategory={selectedCategory}
              />
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}