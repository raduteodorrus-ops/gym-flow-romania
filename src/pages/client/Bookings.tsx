import { PageHeader } from '@/components/layout/PageHeader';
import { useTranslation } from '@/i18n/useTranslation';
import { demoBookings, demoClasses } from '@/data/mockData';
import { Calendar, X } from 'lucide-react';

export default function ClientBookings() {
  const { t } = useTranslation();

  return (
    <div>
      <PageHeader title={t('nav.bookings')} showBack />
      <div className="px-4 py-4 space-y-3 md:px-6">
        {demoBookings.map(bk => {
          const cls = demoClasses.find(c => c.id === bk.classId);
          return (
            <div key={bk.id} className="glass-card p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Calendar className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{cls?.name || 'Clasă'}</p>
                  <p className="text-xs text-muted-foreground">{cls?.date} • {cls?.startTime}</p>
                </div>
              </div>
              <button className="p-2 rounded-lg hover:bg-destructive/10 text-destructive">
                <X className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
