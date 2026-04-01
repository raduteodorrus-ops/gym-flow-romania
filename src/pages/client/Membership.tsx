import { PageHeader } from '@/components/layout/PageHeader';
import { useTranslation } from '@/i18n/useTranslation';
import { demoMembership, plans } from '@/data/mockData';

export default function ClientMembership() {
  const { t } = useTranslation();
  const plan = plans.find(p => p.id === demoMembership.planId);
  const daysLeft = Math.max(0, Math.ceil((new Date(demoMembership.endDate).getTime() - Date.now()) / 86400000));

  return (
    <div>
      <PageHeader title={t('nav.membership')} showBack />
      <div className="px-4 py-4 space-y-4 md:px-6">
        <div className="glass-card p-6 glow-primary-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary">{t('membership.active')}</span>
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-1">{plan?.nameRo}</h2>
          <p className="text-muted-foreground text-sm mb-4">Lupeni</p>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-muted rounded-lg p-3">
              <p className="text-xs text-muted-foreground">Data început</p>
              <p className="text-sm font-semibold text-foreground">{demoMembership.startDate}</p>
            </div>
            <div className="bg-muted rounded-lg p-3">
              <p className="text-xs text-muted-foreground">Data expirare</p>
              <p className="text-sm font-semibold text-foreground">{demoMembership.endDate}</p>
            </div>
          </div>
          <div className="mb-4">
            <div className="flex justify-between text-xs text-muted-foreground mb-1">
              <span>{daysLeft} {t('membership.daysLeft')}</span>
              <span>30 zile</span>
            </div>
            <div className="h-2 rounded-full bg-muted overflow-hidden">
              <div className="h-full rounded-full gradient-primary" style={{ width: `${(daysLeft / 30) * 100}%` }} />
            </div>
          </div>
          <button className="w-full py-2.5 rounded-lg gradient-primary text-primary-foreground font-semibold text-sm">{t('membership.renew')}</button>
        </div>
      </div>
    </div>
  );
}
