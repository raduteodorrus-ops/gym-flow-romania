import { PageHeader } from '@/components/layout/PageHeader';
import { useTranslation } from '@/i18n/useTranslation';
import { UserCircle, TrendingUp } from 'lucide-react';

const clients = [
  { name: 'Ioana Popa', sessions: 12, progress: 'În creștere' },
  { name: 'Mihai Radu', sessions: 8, progress: 'Stabil' },
  { name: 'Diana Stoica', sessions: 15, progress: 'În creștere' },
  { name: 'Cristian Barbu', sessions: 6, progress: 'Nou' },
];

export default function TrainerClients() {
  const { t } = useTranslation();

  return (
    <div>
      <PageHeader title={t('nav.clients')} />
      <div className="px-4 py-4 space-y-2 md:px-6">
        {clients.map(c => (
          <div key={c.name} className="glass-card p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <UserCircle className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{c.name}</p>
                <p className="text-xs text-muted-foreground">{c.sessions} ședințe</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-xs text-primary">
              <TrendingUp className="h-3 w-3" /> {c.progress}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
