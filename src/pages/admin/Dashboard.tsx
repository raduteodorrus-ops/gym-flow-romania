import { PageHeader } from '@/components/layout/PageHeader';
import { StatCard } from '@/components/ui/stat-card';
import { useTranslation } from '@/i18n/useTranslation';
import { statsData } from '@/data/mockData';
import { Users, TrendingUp, ScanLine, AlertTriangle } from 'lucide-react';

export default function AdminDashboard() {
  const { t } = useTranslation();

  return (
    <div>
      <PageHeader title={t('nav.dashboard')} />
      <div className="px-4 py-4 space-y-6 md:px-6">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <StatCard icon={Users} label={t('dashboard.activeMembers')} value={statsData.activeMembers} subtitle={`+${statsData.memberGrowth}%`} />
          <StatCard icon={TrendingUp} label={t('dashboard.revenue')} value={`${statsData.revenue} RON`} subtitle={`+${statsData.revenueGrowth}%`} />
          <StatCard icon={ScanLine} label={t('dashboard.checkInsToday')} value={statsData.checkInsToday} />
          <StatCard icon={AlertTriangle} label={t('dashboard.expiring')} value={statsData.expiringMemberships} />
        </div>

        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Venituri lunare (RON)</h3>
          <div className="h-48 flex items-end gap-2">
            {[32000, 38000, 35000, 42000, 45000, 48750].map((v, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full rounded-t-md gradient-primary" style={{ height: `${(v / 50000) * 100}%` }} />
                <span className="text-[10px] text-muted-foreground">{['Oct', 'Nov', 'Dec', 'Ian', 'Feb', 'Mar'][i]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
