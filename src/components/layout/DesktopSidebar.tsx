import { NavLink } from 'react-router-dom';
import { LucideIcon, Dumbbell, LogOut, Globe } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useTranslation } from '@/i18n/useTranslation';

interface NavItem {
  to: string;
  icon: LucideIcon;
  label: string;
}

export function DesktopSidebar({ items }: { items: NavItem[] }) {
  const { logout } = useAuth();
  const { lang, setLang } = useTranslation();

  return (
    <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 border-r border-border bg-sidebar">
      <div className="flex items-center gap-3 px-6 py-5 border-b border-border">
        <div className="h-8 w-8 rounded-lg gradient-primary flex items-center justify-center">
          <Dumbbell className="h-4 w-4 text-primary-foreground" />
        </div>
        <span className="font-bold text-foreground text-lg">The Fitness Lab</span>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {items.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent'
              }`
            }
          >
            <Icon className="h-4 w-4" />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="px-3 py-4 border-t border-border space-y-1">
        <button
          onClick={() => setLang(lang === 'ro' ? 'en' : 'ro')}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent w-full"
        >
          <Globe className="h-4 w-4" />
          {lang === 'ro' ? 'English' : 'Română'}
        </button>
        <button
          onClick={logout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-destructive hover:bg-sidebar-accent w-full"
        >
          <LogOut className="h-4 w-4" />
          Deconectare
        </button>
      </div>
    </aside>
  );
}
