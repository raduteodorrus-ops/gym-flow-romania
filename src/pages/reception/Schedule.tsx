import { PageHeader } from '@/components/layout/PageHeader';
import { useTranslation } from '@/i18n/useTranslation';
import { demoClasses } from '@/data/mockData';
import { Clock, Users } from 'lucide-react';

export default function ReceptionSchedule() {
  const { t } = useTranslation();
  const todayClasses = demoClasses.filter(c => c.date === '2026-04-01');

  return (
    <div>
      <PageHeader title={t('nav.schedule')} />
      <div className="px-4 py-4 space-y-3 md:px-6">
        <h3 className="text-sm font-semibold text-muted-foreground">{t('common.today')} — 1 Aprilie 2026</h3>
        {todayClasses.map(cls => (
          <div key={cls.id} className="glass-card p-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-foreground">{cls.name}</p>
              <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {cls.startTime} - {cls.endTime}</span>
                <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {cls.enrolled}/{cls.capacity}</span>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded text-xs font-medium bg-primary/10 text-primary">{cls.type}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
