import type { HobbyCategory } from '@/features/hobby/constants/categories';

export const getCategoryColor = (category: HobbyCategory | string) => {
  switch (category) {
    case 'sports':
      return 'bg-brand-red text-white';
    case 'intelligence':
      return 'bg-brand-teal text-white';
    case 'art':
      return 'bg-brand-gold text-neutral-dark';
    default:
      return 'bg-gray-500 text-white';
  }
};

export const getCategoryName = (category: HobbyCategory | string) => {
  switch (category) {
    case 'sports':
      return '운동형';
    case 'intelligence':
      return '지능형';
    case 'art':
      return '예술형';
    default:
      return '기타';
  }
};