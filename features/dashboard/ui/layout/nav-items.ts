export interface NavItem {
  label: string;
  icon: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Orders', icon: 'shopping-cart', href: '/orders' },
  { label: 'Products', icon: 'file-text', href: '/products' },
];
