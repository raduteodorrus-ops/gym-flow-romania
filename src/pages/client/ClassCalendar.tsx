import { useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { useTranslation } from '@/i18n/useTranslation';
import { demoClasses } from '@/data/mockData';
import { Clock, Users, MapPin } from 'lucide-react';

const types = ['Toate', 'HIIT', 'Yoga', 'Cardio', 'CrossFit', 'Pilates'];

export default function ClassCalendar() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState('Toate');
  const filtered = filter === 'Toate' ? demoClasses : demoClasses.filter(c => c.type === filter);

  return (
    <div>
      <PageHeader title={t('nav.classes')} showBack />
      <div className="px-4 py-4 space-y-4 md:px-6">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {types.map(type => (
            <button key={type} onClick={() => setFilter(type)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                filter === type ? 'gradient-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:text-foreground'
              }`}>
              {type === 'Toate' ? t('common.all') : type}
            </button>
          ))}
        </div>
        <div className="space-y-3">
          {filtered.map(cls => {
            const spotsLeft = cls.capacity - cls.enrolled;
            return (
              <div key={cls.id} className="glass-card p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-foreground">{cls.name}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{cls.date}</p>
                  </div>
                  <span className="px-2 py-0.5 rounded text-xs font-medium bg-primary/10 text-primary">{cls.type}</span>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {cls.startTime} - {cls.endTime}</span>
                  <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {spotsLeft} {t('classes.spots')}</span>
                  <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {cls.locationId === 'loc-1' ? 'Lupeni' : cls.locationId === 'loc-2' ? 'Vulcan' : 'Petroșani'}</span>
                </div>
                <button className={`mt-3 w-full py-2 rounded-lg text-xs font-semibold transition-opacity ${
                  spotsLeft > 0 ? 'gradient-primary text-primary-foreground hover:opacity-90' : 'bg-muted text-muted-foreground cursor-not-allowed'
                }`} disabled={spotsLeft === 0}>
                  {spotsLeft > 0 ? t('classes.book') : t('classes.full')}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
