import { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';

export function StatCard({ icon: Icon, label, value, subtitle, className = '' }: {
  icon: LucideIcon; label: string; value: string | number; subtitle?: string; className?: string;
}) {
  return (
    <div className={`glass-card p-4 space-y-2 ${className}`}>
      <div className="flex items-center gap-2 text-muted-foreground">
        <Icon className="h-4 w-4" />
        <span className="text-xs font-medium uppercase tracking-wider">{label}</span>
      </div>
      <p className="text-2xl font-bold text-foreground">{value}</p>
      {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

export function ActionCard({ icon: Icon, label, onClick }: {
  icon: LucideIcon; label: string; onClick?: () => void;
}) {
  return (
    <button onClick={onClick} className="glass-card p-4 flex flex-col items-center gap-2 hover:border-primary/50 transition-colors active:scale-95">
      <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <span className="text-xs font-medium text-foreground">{label}</span>
    </button>
  );
}

export function EmptyState({ icon: Icon, title, description, action }: {
  icon: LucideIcon; title: string; description: string; action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="h-12 w-12 rounded-2xl bg-muted flex items-center justify-center mb-4">
        <Icon className="h-6 w-6 text-muted-foreground" />
      </div>
      <h3 className="font-semibold text-foreground mb-1">{title}</h3>
      <p className="text-sm text-muted-foreground mb-4">{description}</p>
      {action}
    </div>
  );
}
