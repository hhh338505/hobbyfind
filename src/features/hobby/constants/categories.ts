export const HOBBY_CATEGORIES = [
  { id: 'sports', name: '운동형', href: '/category/sports' },
  { id: 'intelligence', name: '지능형', href: '/category/intelligence' },
  { id: 'art', name: '예술형', href: '/category/art' },
] as const;

export const FILTER_TABS = [
  { id: 'all', name: '전체' },
  ...HOBBY_CATEGORIES.map(({ id, name }) => ({ id, name })),
] as const;

export type HobbyCategory = (typeof HOBBY_CATEGORIES)[number]['id'];