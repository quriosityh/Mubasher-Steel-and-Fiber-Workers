import type { ProjectCategory } from './sanity';

export interface CategoryMeta {
  code: string;
  key: ProjectCategory;
  label: string;
  shortLabel: string;
}

export const CATEGORIES: readonly CategoryMeta[] = [
  { code: '01', key: 'gates', label: 'Gates', shortLabel: 'Gates' },
  {
    code: '02',
    key: 'grills-windows',
    label: 'Grills & Windows',
    shortLabel: 'Grills',
  },
  {
    code: '03',
    key: 'railings-stairs',
    label: 'Railings & Stairs',
    shortLabel: 'Railings',
  },
  { code: '04', key: 'shades', label: 'Shades', shortLabel: 'Shades' },
  { code: '05', key: 'furniture', label: 'Furniture', shortLabel: 'Furniture' },
  { code: '06', key: 'repairs', label: 'Repairs', shortLabel: 'Repairs' },
  {
    code: '07',
    key: 'art-decor',
    label: 'Metal Art & Decor',
    shortLabel: 'Metal Art',
  },
] as const;

export function getCategoryMeta(key: ProjectCategory): CategoryMeta {
  return CATEGORIES.find((c) => c.key === key) ?? CATEGORIES[0];
}

export function isProjectCategory(value: string | null): value is ProjectCategory {
  return Boolean(value && CATEGORIES.some((c) => c.key === value));
}
