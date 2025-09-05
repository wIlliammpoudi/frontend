import { 
  Home, 
  FileText, 
  Settings, 
  Users,
  PanelLeftClose,
  PanelRightOpen 
} from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { NavItem } from './nav-item';
import { useSidebar } from '@/hooks/use-sidebar';
import type { NavItem as NavItemType } from '@/types/navigation';

// Configuration des éléments de navigation
const navigationItems: NavItemType[] = [
  {
    href: '/',
    icon: Home,
    label: 'Accueil'
  },
  {
    href: '/notes',
    icon: FileText,
    label: 'Notes',
    badge: '12'
  },
  {
    href: '/collaborators',
    icon: Users,
    label: 'Collaborateurs'
  },
  {
    href: '/settings',
    icon: Settings,
    label: 'Paramètres'
  }
];

export function CollapsibleSideNav() {
//   const { pathname } = useLocation();
  const { isCollapsed, toggle } = useSidebar();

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
          <h2 className="text-lg font-semibold">ColabNote</h2>
        )}
        
        <Button
          variant="ghost"
          size="icon"
          onClick={toggle}
          className={cn(
            "h-8 w-8",
            isCollapsed ? "mx-auto" : "ml-auto"
          )}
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
            // isActive={pathname === item.href}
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
            <span className="text-xs font-medium text-primary">JD</span>
          </div>
          
          {!isCollapsed && (
            <div className="flex-1 text-left text-sm leading-tight">
              <span className="block font-medium">John Doe</span>
              <span className="text-muted-foreground">john@example.com</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}