import type { LucideIcon } from 'lucide-react';

export interface NavItem {
  href: string;
  icon: LucideIcon;
  label: string;
  badge?: string | number;
}

export interface NavItemProps extends NavItem {
  isCollapsed: boolean;
  isActive?: boolean;
}