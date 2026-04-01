import { PageHeader } from '@/components/layout/PageHeader';
import { useTranslation } from '@/i18n/useTranslation';
import { UserCircle, Star } from 'lucide-react';

const trainers = [
  { id: '1', name: 'Andrei Munteanu', specialty: 'CrossFit, HIIT', location: 'Lupeni', rating: 4.8, clients: 24 },
  { id: '2', name: 'Raluca Vasile', specialty: 'Yoga, Pilates', location: 'Vulcan', rating: 4.9, clients: 18 },
  { id: '3', name: 'Dan Moldovan', specialty: 'Spinning, Cardio', location: 'Petroșani', rating: 4.7, clients: 22 },
];

export default function AdminTrainers() {
  const { t } = useTranslation();

  return (
    <div>
      <PageHeader title={t('nav.trainers')} />
      <div className="px-4 py-4 space-y-3 md:px-6">
        {trainers.map(tr => (
          <div key={tr.id} className="glass-card p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <UserCircle className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{tr.name}</p>
                <p className="text-xs text-muted-foreground">{tr.specialty}</p>
                <p className="text-xs text-muted-foreground">{tr.location} • {tr.clients} clienți</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-primary">
              <Star className="h-3.5 w-3.5 fill-current" />
              <span className="text-sm font-semibold">{tr.rating}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
