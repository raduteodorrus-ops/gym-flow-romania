import { PageHeader } from '@/components/layout/PageHeader';
import { useTranslation } from '@/i18n/useTranslation';
import { useAuth } from '@/contexts/AuthContext';
import { Camera, Mail, Star } from 'lucide-react';

export default function TrainerProfile() {
  const { t } = useTranslation();
  const { user } = useAuth();

  return (
    <div>
      <PageHeader title={t('nav.profile')} />
      <div className="px-4 py-6 space-y-6 md:px-6">
        <div className="flex flex-col items-center">
          <div className="relative mb-4">
            <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center text-2xl font-bold text-primary">
              {user?.name?.charAt(0) || 'T'}
            </div>
            <button className="absolute bottom-0 right-0 h-7 w-7 rounded-full gradient-primary flex items-center justify-center">
              <Camera className="h-3.5 w-3.5 text-primary-foreground" />
            </button>
          </div>
          <h2 className="text-lg font-bold text-foreground">{user?.name}</h2>
          <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
            <Mail className="h-3.5 w-3.5" /> {user?.email}
          </div>
          <div className="flex items-center gap-1 text-primary mt-2">
            <Star className="h-4 w-4 fill-current" />
            <span className="text-sm font-semibold">4.8</span>
            <span className="text-xs text-muted-foreground ml-1">rating</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Clienți', value: '24' },
            { label: 'Clase/săpt.', value: '12' },
            { label: 'Experiență', value: '5 ani' },
          ].map(s => (
            <div key={s.label} className="glass-card p-4 text-center">
              <p className="text-xl font-bold text-foreground">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="glass-card p-4">
          <h3 className="text-sm font-semibold text-foreground mb-2">Specializări</h3>
          <div className="flex flex-wrap gap-2">
            {['CrossFit', 'HIIT', 'Fitness funcțional', 'Pierdere greutate'].map(s => (
              <span key={s} className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">{s}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
