import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Dumbbell, Mail, Lock, User, Phone, ArrowRight } from 'lucide-react';
import { useTranslation } from '@/i18n/useTranslation';

export default function Register() {
  const { t } = useTranslation();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) => setForm(p => ({ ...p, [k]: e.target.value }));

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-sm">
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center">
            <Dumbbell className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-xl text-foreground">The Fitness Lab</span>
        </div>

        <div className="glass-card p-6">
          <h2 className="text-xl font-bold text-foreground mb-6 text-center">{t('auth.register')}</h2>
          <form className="space-y-4" onSubmit={e => e.preventDefault()}>
            {[
              { key: 'name', label: t('auth.name'), icon: User, type: 'text', placeholder: 'Ion Popescu' },
              { key: 'email', label: t('auth.email'), icon: Mail, type: 'email', placeholder: 'email@exemplu.ro' },
              { key: 'phone', label: t('auth.phone'), icon: Phone, type: 'tel', placeholder: '0722 123 456' },
              { key: 'password', label: t('auth.password'), icon: Lock, type: 'password', placeholder: '••••••••' },
            ].map(f => (
              <div key={f.key}>
                <label className="text-xs font-medium text-muted-foreground mb-1.5 block">{f.label}</label>
                <div className="relative">
                  <f.icon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input type={f.type} value={form[f.key as keyof typeof form]} onChange={set(f.key)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-muted border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    placeholder={f.placeholder} />
                </div>
              </div>
            ))}
            <button type="submit" className="w-full py-2.5 rounded-lg gradient-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
              {t('auth.register')} <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-muted-foreground mt-6">
          {t('auth.hasAccount')}{' '}
          <Link to="/login" className="text-primary font-medium hover:underline">{t('auth.login')}</Link>
        </p>
      </div>
    </div>
  );
}
