import { Link } from 'react-router-dom';
import { Check, Dumbbell, ArrowLeft } from 'lucide-react';
import { plans } from '@/data/mockData';
import { useTranslation } from '@/i18n/useTranslation';

export default function Memberships() {
  const { lang } = useTranslation();

  return (
    <div className="min-h-screen bg-background px-4 py-8">
      <div className="container max-w-4xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="h-4 w-4" /> Înapoi
        </Link>
        <div className="text-center mb-10">
          <div className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center mx-auto mb-4">
            <Dumbbell className="h-5 w-5 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Alege abonamentul tău</h1>
          <p className="text-muted-foreground">Fără contracte. Anulează oricând.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {plans.map((plan, i) => (
            <div key={plan.id} className={`glass-card p-6 relative ${i === 0 ? 'border-primary/50 glow-primary-sm' : ''}`}>
              {i === 0 && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-xs font-semibold gradient-primary text-primary-foreground">
                  Popular
                </span>
              )}
              <h3 className="text-lg font-bold text-foreground">{lang === 'ro' ? plan.nameRo : plan.name}</h3>
              <div className="flex items-baseline gap-1 mt-2 mb-4">
                <span className="text-3xl font-extrabold text-foreground">{plan.price}</span>
                <span className="text-sm text-muted-foreground">{plan.currency}</span>
              </div>
              <ul className="space-y-2 mb-6">
                {(lang === 'ro' ? plan.featuresRo : plan.features).map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm text-foreground">
                    <Check className="h-4 w-4 text-primary flex-shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <Link to={`/checkout?plan=${plan.id}`}
                className={`block w-full py-2.5 rounded-lg text-center text-sm font-semibold transition-opacity ${
                  i === 0 ? 'gradient-primary text-primary-foreground hover:opacity-90' : 'bg-muted text-foreground hover:bg-muted/80'
                }`}>
                Alege planul
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
