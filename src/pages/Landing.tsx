import { Link } from 'react-router-dom';
import { Dumbbell, ArrowRight, MapPin, Zap, Users, Clock } from 'lucide-react';
import { useTranslation } from '@/i18n/useTranslation';
import { locations } from '@/data/mockData';

export default function Landing() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="container flex items-center justify-between py-3">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg gradient-primary flex items-center justify-center">
              <Dumbbell className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-foreground">The Fitness Lab</span>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/login" className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors">
              {t('auth.login')}
            </Link>
            <Link to="/register" className="px-4 py-2 text-sm font-medium rounded-lg gradient-primary text-primary-foreground hover:opacity-90 transition-opacity">
              {t('auth.register')}
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-24 pb-16 px-4 md:pt-32 md:pb-24">
        <div className="container max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium mb-6 animate-fade-in">
            <Zap className="h-3 w-3" /> Valea Jiului • 3 Locații
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-foreground leading-tight mb-4 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Transformă-ți corpul.{' '}
            <span className="text-gradient">Transformă-ți viața.</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Antrenamente de clasă mondială în Lupeni, Vulcan și Petroșani. Un singur abonament, toate locațiile.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <Link to="/register" className="w-full sm:w-auto px-8 py-3.5 rounded-xl gradient-primary text-primary-foreground font-semibold text-base hover:opacity-90 transition-opacity glow-primary flex items-center justify-center gap-2">
              {t('landing.cta')} <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/memberships" className="w-full sm:w-auto px-8 py-3.5 rounded-xl border border-border text-foreground font-semibold text-base hover:bg-muted transition-colors flex items-center justify-center">
              {t('landing.viewPlans')}
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-border">
        <div className="container grid grid-cols-3 gap-4 max-w-3xl mx-auto text-center">
          {[
            { value: '3', label: 'Locații' },
            { value: '340+', label: 'Membri activi' },
            { value: '50+', label: 'Clase/săptămână' },
          ].map(s => (
            <div key={s.label}>
              <p className="text-2xl md:text-3xl font-bold text-primary">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4">
        <div className="container max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-10">De ce The Fitness Lab?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: MapPin, title: '3 Locații', desc: 'Lupeni, Vulcan, Petroșani — alege sala cea mai apropiată.' },
              { icon: Users, title: 'Antrenori Certificați', desc: 'Echipă de profesioniști dedicați rezultatelor tale.' },
              { icon: Clock, title: 'Program Flexibil', desc: 'Clase de dimineața până seara, 6 zile pe săptămână.' },
            ].map(f => (
              <div key={f.title} className="glass-card p-6 text-center">
                <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <f.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-16 px-4 border-t border-border">
        <div className="container max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-10">Locațiile noastre</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {locations.map(loc => (
              <div key={loc.id} className="glass-card p-5">
                <h3 className="font-bold text-foreground mb-1">{loc.city}</h3>
                <p className="text-sm text-muted-foreground mb-2">{loc.address}</p>
                <div className="flex items-center gap-1 text-xs text-primary">
                  <Clock className="h-3 w-3" /> {loc.openHours}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4 text-center text-sm text-muted-foreground">
        <p>© 2026 The Fitness Lab. Toate drepturile rezervate.</p>
      </footer>
    </div>
  );
}
