import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, CreditCard, Shield } from 'lucide-react';
import { plans } from '@/data/mockData';

export default function Checkout() {
  const [params] = useSearchParams();
  const plan = plans.find(p => p.id === params.get('plan')) || plans[0];

  return (
    <div className="min-h-screen bg-background px-4 py-8">
      <div className="container max-w-lg mx-auto">
        <Link to="/memberships" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="h-4 w-4" /> Înapoi la abonamente
        </Link>

        <div className="glass-card p-6 mb-4">
          <h2 className="text-lg font-bold text-foreground mb-1">Finalizare comandă</h2>
          <p className="text-sm text-muted-foreground">Completează datele pentru a activa abonamentul.</p>
        </div>

        <div className="glass-card p-5 mb-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-foreground">{plan.nameRo}</p>
              <p className="text-xs text-muted-foreground">{plan.duration} zile</p>
            </div>
            <p className="text-xl font-bold text-foreground">{plan.price} {plan.currency}</p>
          </div>
        </div>

        <div className="glass-card p-6 space-y-4">
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Titular card</label>
            <input className="w-full px-4 py-2.5 rounded-lg bg-muted border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="Numele de pe card" />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Număr card</label>
            <div className="relative">
              <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-muted border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="4242 4242 4242 4242" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Expiră</label>
              <input className="w-full px-4 py-2.5 rounded-lg bg-muted border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="MM/AA" />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">CVV</label>
              <input className="w-full px-4 py-2.5 rounded-lg bg-muted border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="123" />
            </div>
          </div>
          <button className="w-full py-3 rounded-lg gradient-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
            <Shield className="h-4 w-4" /> Plătește {plan.price} {plan.currency}
          </button>
          <p className="text-xs text-muted-foreground text-center">Plată securizată prin Revolut Business</p>
        </div>
      </div>
    </div>
  );
}
