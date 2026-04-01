import { PageHeader } from '@/components/layout/PageHeader';
import { useTranslation } from '@/i18n/useTranslation';
import { useAuth } from '@/contexts/AuthContext';
import { Camera, Mail, Phone, Lock } from 'lucide-react';

export default function ClientProfile() {
  const { t } = useTranslation();
  const { user } = useAuth();

  return (
    <div>
      <PageHeader title={t('nav.profile')} showBack />
      <div className="px-4 py-6 space-y-6 md:px-6">
        <div className="flex flex-col items-center">
          <div className="relative mb-4">
            <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center text-2xl font-bold text-primary">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <button className="absolute bottom-0 right-0 h-7 w-7 rounded-full gradient-primary flex items-center justify-center">
              <Camera className="h-3.5 w-3.5 text-primary-foreground" />
            </button>
          </div>
          <h2 className="text-lg font-bold text-foreground">{user?.name}</h2>
          <p className="text-sm text-muted-foreground">{user?.email}</p>
        </div>

        <div className="space-y-3">
          {[
            { icon: Mail, label: t('auth.email'), value: user?.email || '' },
            { icon: Phone, label: t('auth.phone'), value: user?.phone || '0722 123 456' },
          ].map(f => (
            <div key={f.label} className="glass-card p-4">
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">{f.label}</label>
              <div className="relative">
                <f.icon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input defaultValue={f.value}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-muted border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
              </div>
            </div>
          ))}
          <div className="glass-card p-4">
            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">{t('auth.password')}</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input type="password" defaultValue="••••••••"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-muted border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
            </div>
          </div>
        </div>

        <button className="w-full py-2.5 rounded-lg gradient-primary text-primary-foreground font-semibold text-sm">{t('common.save')}</button>
      </div>
    </div>
  );
}
