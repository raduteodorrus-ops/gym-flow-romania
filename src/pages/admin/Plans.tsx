import { PageHeader } from '@/components/layout/PageHeader';
import { useTranslation } from '@/i18n/useTranslation';
import { plans } from '@/data/mockData';
import { Check, Edit } from 'lucide-react';

export default function AdminPlans() {
  const { t } = useTranslation();

  return (
    <div>
      <PageHeader title={t('nav.plans')}>
        <button className="px-4 py-1.5 rounded-lg gradient-primary text-primary-foreground text-xs font-semibold">+ Plan nou</button>
      </PageHeader>
      <div className="px-4 py-4 space-y-3 md:px-6">
        {plans.map(plan => (
          <div key={plan.id} className="glass-card p-5">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-bold text-foreground">{plan.nameRo}</h3>
                <p className="text-2xl font-extrabold text-foreground mt-1">{plan.price} <span className="text-sm font-normal text-muted-foreground">{plan.currency}</span></p>
              </div>
              <button className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground"><Edit className="h-4 w-4" /></button>
            </div>
            <ul className="space-y-1 mt-3">
              {plan.featuresRo.map(f => (
                <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Check className="h-3.5 w-3.5 text-primary" /> {f}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
