import {
  FileText,
  Settings,
  PanelLeftClose,
  PanelRightOpen,
  User,
  Folders,
  Star
} from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { NavItem } from './nav-item';
import { useSidebar } from '@/hooks/use-sidebar';
import { useAuthStore } from '@/stores/authStore';
import type { NavItem as NavItemType } from '@/types/navigation';
import { getRelativeAvatarUrl } from "@/lib/utils";

import { useLocation } from 'react-router-dom';
import { AvatarImage, Avatar, AvatarFallback } from '../ui/avatar';


// Configuration des éléments de navigation
const navigationItems: NavItemType[] = [
  {
    href: '/app/folders',
    icon: Folders,
    label: 'Dossiers'
  },
  {
    href: '/app/notes',
    icon: FileText,
    label: 'Notes'
  },
  {
    href: '/app/favorites',
    icon: Star,
    label: 'Favoris'
  },
  {
    href: '/app/settings',
    icon: Settings,
    label: 'Paramètres'
  }
];

export function CollapsibleSideNav() {
  const { pathname } = useLocation();
  const { isCollapsed, toggle } = useSidebar();
  const { user } = useAuthStore();

  return (
    <div
      className={cn(
        "relative flex h-full flex-col border-r bg-background transition-all duration-300 ease-in-out",
        isCollapsed ? "w-16" : "w-64" 
      )}
    >
      {/* En-tête avec titre et bouton de basculement */}
      <div className="flex h-14 items-center border-b px-3">
        {!isCollapsed && (
          <img src="/ColabnoteIcon.png" alt="ColabNote Icon" className="h-10 w-10" />
        )}
        
        <Button
          variant="ghost"
          size="icon"
          onClick={toggle}
          className={`h-8 w-8 ${isCollapsed ? "mx-auto" : "ml-auto"}`}
          aria-label={isCollapsed ? "Étendre la sidebar" : "Réduire la sidebar"}
        >
          {isCollapsed ? (
            <PanelRightOpen className="h-4 w-4" />
          ) : (
            <PanelLeftClose className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Navigation principale */}
      <nav className="flex-1 space-y-1 p-3">
        {navigationItems.map((item) => (
          <NavItem
            key={item.href}
            {...item}
            isCollapsed={isCollapsed}
            isActive={pathname.startsWith(item.href)}
          />
        ))}
      </nav>

      {/* Section utilisateur en bas */}
      <div className="border-t p-3">
        <div
          className={cn(
            "flex items-center gap-3 rounded-lg p-2 text-sm",
            isCollapsed && "justify-center"
          )}
        >
          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
            <Avatar className="h-8 w-8">
              <AvatarImage src={getRelativeAvatarUrl(user?.avatarUrl) || undefined} alt="User avatar" />
              <AvatarFallback>
                <User className="h-4 w-4" />
              </AvatarFallback>
            </Avatar>
          </div>
          
          {!isCollapsed && user && (
            <div className="flex-1 text-left text-sm leading-tight">
              <span className="block font-medium">{user.firstName} {user.lastName}</span>
              <span className="text-muted-foreground">{user.email}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}