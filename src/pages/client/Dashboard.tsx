import { useNavigate } from 'react-router-dom';
import { QrCode, Calendar, CreditCard, User, Trophy, Clock } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { StatCard, ActionCard } from '@/components/ui/stat-card';
import { useAuth } from '@/contexts/AuthContext';
import { useTranslation } from '@/i18n/useTranslation';
import { demoClasses, demoMembership } from '@/data/mockData';

export default function ClientDashboard() {
  const { user } = useAuth();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const daysLeft = Math.max(0, Math.ceil((new Date(demoMembership.endDate).getTime() - Date.now()) / 86400000));

  return (
    <div>
      <PageHeader title={`${t('dashboard.welcome')}, ${user?.name?.split(' ')[0] || 'Client'}`} />
      <div className="px-4 py-4 space-y-6 md:px-6">
        {/* Membership card */}
        <div className="glass-card p-5 glow-primary-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{t('dashboard.membership')}</span>
            <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary">{t('membership.active')}</span>
          </div>
          <p className="text-lg font-bold text-foreground mb-1">Nelimitat 30 Zile</p>
          <p className="text-sm text-muted-foreground">Lupeni • {daysLeft} {t('membership.daysLeft')}</p>
          <div className="mt-3 h-1.5 rounded-full bg-muted overflow-hidden">
            <div className="h-full rounded-full gradient-primary" style={{ width: `${Math.min(100, (daysLeft / 30) * 100)}%` }} />
          </div>
        </div>

        {/* Quick actions */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3">{t('dashboard.quickActions')}</h3>
          <div className="grid grid-cols-4 gap-3">
            <ActionCard icon={QrCode} label={t('dashboard.showQr')} onClick={() => navigate('/dashboard/qr')} />
            <ActionCard icon={Calendar} label={t('dashboard.bookClass')} onClick={() => navigate('/dashboard/classes')} />
            <ActionCard icon={CreditCard} label={t('nav.invoices')} onClick={() => navigate('/dashboard/invoices')} />
            <ActionCard icon={User} label={t('nav.profile')} onClick={() => navigate('/dashboard/profile')} />
          </div>
        </div>

        {/* Upcoming classes */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-foreground">{t('dashboard.upcoming')}</h3>
            <button onClick={() => navigate('/dashboard/classes')} className="text-xs text-primary font-medium">{t('common.viewAll')}</button>
          </div>
          <div className="space-y-2">
            {demoClasses.slice(0, 3).map(cls => (
              <div key={cls.id} className="glass-card p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Trophy className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{cls.name}</p>
                    <p className="text-xs text-muted-foreground">{cls.date} • {cls.startTime}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" /> {cls.startTime}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
