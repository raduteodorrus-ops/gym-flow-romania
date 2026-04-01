import { PageHeader } from '@/components/layout/PageHeader';
import { useTranslation } from '@/i18n/useTranslation';
import { demoPayments } from '@/data/mockData';
import { Receipt, CheckCircle } from 'lucide-react';

export default function AdminPayments() {
  const { t } = useTranslation();

  return (
    <div>
      <PageHeader title={t('nav.payments')} />
      <div className="px-4 py-4 space-y-2 md:px-6">
        {[...demoPayments, ...demoPayments].map((pay, i) => (
          <div key={`${pay.id}-${i}`} className="glass-card p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center">
                <Receipt className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">{pay.description}</p>
                <p className="text-xs text-muted-foreground">{pay.createdAt}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-foreground">{pay.amount} {pay.currency}</p>
              <span className="flex items-center justify-end gap-1 text-xs text-primary"><CheckCircle className="h-3 w-3" /></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
