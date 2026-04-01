import { Outlet } from 'react-router-dom';
import { LucideIcon } from 'lucide-react';
import { MobileNav } from './MobileNav';
import { DesktopSidebar } from './DesktopSidebar';

interface NavItem {
  to: string;
  icon: LucideIcon;
  label: string;
}

export function AppLayout({ navItems }: { navItems: NavItem[] }) {
  return (
    <div className="min-h-screen bg-background">
      <DesktopSidebar items={navItems} />
      <main className="md:pl-64 pb-20 md:pb-0 min-h-screen">
        <Outlet />
      </main>
      <MobileNav items={navItems.slice(0, 5)} />
    </div>
  );
}
