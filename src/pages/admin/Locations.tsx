import { PageHeader } from '@/components/layout/PageHeader';
import { useTranslation } from '@/i18n/useTranslation';
import { locations } from '@/data/mockData';
import { MapPin, Clock, Phone, Settings } from 'lucide-react';

export default function AdminLocations() {
  const { t } = useTranslation();

  return (
    <div>
      <PageHeader title={t('nav.locations')} />
      <div className="px-4 py-4 space-y-3 md:px-6">
        {locations.map(loc => (
          <div key={loc.id} className="glass-card p-5">
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-bold text-foreground text-lg">{loc.city}</h3>
              <button className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground"><Settings className="h-4 w-4" /></button>
            </div>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> {loc.address}</p>
              <p className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" /> {loc.openHours}</p>
              <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> {loc.phone}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
