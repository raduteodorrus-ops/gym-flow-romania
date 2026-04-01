import { PageHeader } from '@/components/layout/PageHeader';
import { useTranslation } from '@/i18n/useTranslation';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const revenueData = [
  { month: 'Oct', revenue: 32000 }, { month: 'Nov', revenue: 38000 }, { month: 'Dec', revenue: 35000 },
  { month: 'Ian', revenue: 42000 }, { month: 'Feb', revenue: 45000 }, { month: 'Mar', revenue: 48750 },
];

const memberData = [
  { month: 'Oct', members: 280 }, { month: 'Nov', members: 295 }, { month: 'Dec', members: 290 },
  { month: 'Ian', members: 310 }, { month: 'Feb', members: 325 }, { month: 'Mar', members: 342 },
];

export default function AdminAnalytics() {
  const { t } = useTranslation();

  return (
    <div>
      <PageHeader title={t('nav.analytics')} />
      <div className="px-4 py-4 space-y-6 md:px-6">
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Trend venituri (RON)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={revenueData}>
              <XAxis dataKey="month" tick={{ fill: 'hsl(220 10% 55%)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'hsl(220 10% 55%)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'hsl(220 18% 8%)', border: '1px solid hsl(220 14% 16%)', borderRadius: 8, color: '#fff' }} />
              <Bar dataKey="revenue" fill="hsl(142 71% 45%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Creștere membri</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={memberData}>
              <XAxis dataKey="month" tick={{ fill: 'hsl(220 10% 55%)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'hsl(220 10% 55%)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'hsl(220 18% 8%)', border: '1px solid hsl(220 14% 16%)', borderRadius: 8, color: '#fff' }} />
              <Line type="monotone" dataKey="members" stroke="hsl(142 71% 45%)" strokeWidth={2} dot={{ fill: 'hsl(142 71% 45%)', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
