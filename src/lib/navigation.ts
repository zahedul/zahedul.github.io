import { navItems, type NavItem } from '../data/profile';
import { getPublishedPosts } from './posts';

export interface NumberedNavItem extends NavItem {
  sheetNumber: string;
}

export async function getVisibleNavItems(): Promise<NumberedNavItem[]> {
  const hasPosts = (await getPublishedPosts()).length > 0;
  return navItems
    .filter((item) => item.id !== 'writing' || hasPosts)
    .map((item, index) => ({ ...item, sheetNumber: String(index + 1).padStart(2, '0') }));
}

export function findSheetNumber(items: NumberedNavItem[], id: string): string {
  return items.find((item) => item.id === id)?.sheetNumber ?? '00';
}
