import { PageHeader } from '@/components/layout/PageHeader';
import { useTranslation } from '@/i18n/useTranslation';
import { demoClasses } from '@/data/mockData';
import { Clock, Users, MapPin } from 'lucide-react';

const days = ['Lun', 'Mar', 'Mie', 'Joi', 'Vin', 'Sâm'];

export default function TrainerSchedule() {
  const { t } = useTranslation();

  return (
    <div>
      <PageHeader title={t('nav.schedule')} />
      <div className="px-4 py-4 space-y-4 md:px-6">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {days.map((d, i) => (
            <button key={d} className={`flex flex-col items-center px-4 py-2 rounded-xl text-xs font-medium min-w-[52px] transition-colors ${
              i === 0 ? 'gradient-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
            }`}>
              <span>{d}</span>
              <span className="text-lg font-bold">{i + 1}</span>
            </button>
          ))}
        </div>
        <div className="space-y-3">
          {demoClasses.map(cls => (
            <div key={cls.id} className="glass-card p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-foreground">{cls.name}</h3>
                <span className="px-2 py-0.5 rounded text-xs font-medium bg-primary/10 text-primary">{cls.type}</span>
              </div>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {cls.startTime}-{cls.endTime}</span>
                <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {cls.enrolled}/{cls.capacity}</span>
                <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {cls.locationId === 'loc-1' ? 'Lupeni' : cls.locationId === 'loc-2' ? 'Vulcan' : 'Petroșani'}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
