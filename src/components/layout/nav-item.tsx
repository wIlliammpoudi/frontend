import { cn } from '@/lib/utils';
import type { NavItemProps } from '@/types/navigation';
import { Link } from 'react-router';

export function NavItem({ 
  href, 
  icon: Icon, 
  label, 
  badge,
  isCollapsed, 
  isActive = false 
}: NavItemProps) {
  return (
    <Link
      to={href}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all",
        "hover:bg-accent hover:text-accent-foreground",
        isActive
          ? "bg-primary text-primary-foreground hover:bg-primary/90"
          : "text-muted-foreground hover:text-foreground",
        isCollapsed && "justify-center px-2"
      )}
    >
      <Icon className="h-4 w-4 flex-shrink-0" />
      
      <span
        className={cn(
          "transition-all duration-200 ease-in-out",
          isCollapsed ? "opacity-0 w-0 overflow-hidden" : "opacity-100"
        )}
      >
        {label}
      </span>
      
      {badge && !isCollapsed && (
        <span className="ml-auto rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold tabular-nums text-primary">
          {badge}
        </span>
      )}
    </Link>
  );
}