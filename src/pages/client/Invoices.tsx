import { PageHeader } from '@/components/layout/PageHeader';
import { useTranslation } from '@/i18n/useTranslation';
import { demoPayments } from '@/data/mockData';
import { Receipt, CheckCircle } from 'lucide-react';

export default function ClientInvoices() {
  const { t } = useTranslation();

  return (
    <div>
      <PageHeader title={t('nav.invoices')} showBack />
      <div className="px-4 py-4 space-y-3 md:px-6">
        {demoPayments.map(pay => (
          <div key={pay.id} className="glass-card p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Receipt className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{pay.description}</p>
                <p className="text-xs text-muted-foreground">{pay.createdAt}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-foreground">{pay.amount} {pay.currency}</p>
              <span className="flex items-center gap-1 text-xs text-primary"><CheckCircle className="h-3 w-3" /> Plătit</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
