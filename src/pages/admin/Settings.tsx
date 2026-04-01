import { PageHeader } from '@/components/layout/PageHeader';
import { useTranslation } from '@/i18n/useTranslation';
import { Globe, Shield, Bell as BellIcon } from 'lucide-react';

export default function AdminSettings() {
  const { t, lang, setLang } = useTranslation();

  return (
    <div>
      <PageHeader title={t('nav.settings')} />
      <div className="px-4 py-4 space-y-3 md:px-6">
        <div className="glass-card p-5">
          <div className="flex items-center gap-3 mb-4">
            <Globe className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-foreground">Limbă</h3>
          </div>
          <div className="flex gap-2">
            {(['ro', 'en'] as const).map(l => (
              <button key={l} onClick={() => setLang(l)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  lang === l ? 'gradient-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                }`}>
                {l === 'ro' ? 'Română' : 'English'}
              </button>
            ))}
          </div>
        </div>
        <div className="glass-card p-5">
          <div className="flex items-center gap-3 mb-2">
            <Shield className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-foreground">Securitate</h3>
          </div>
          <p className="text-sm text-muted-foreground">Autentificare email/parolă + Google OAuth (placeholder)</p>
        </div>
        <div className="glass-card p-5">
          <div className="flex items-center gap-3 mb-2">
            <BellIcon className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-foreground">Notificări</h3>
          </div>
          <p className="text-sm text-muted-foreground">Configurare notificări email și push</p>
        </div>
      </div>
    </div>
  );
}
