import {
  ShoppingCart,
  Package,
  FileText,
  Settings,
  type LucideProps,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<LucideProps>> = {
  'shopping-cart': ShoppingCart,
  'package': Package,
  'file-text': FileText,
  'settings': Settings,
};

interface SidebarIconProps extends LucideProps {
  name: string;
}

export function SidebarIcon({ name, ...props }: SidebarIconProps) {
  const Icon = ICON_MAP[name] ?? FileText;
  return <Icon {...props} />;
}
