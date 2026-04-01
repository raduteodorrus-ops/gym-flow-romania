import { PageHeader } from '@/components/layout/PageHeader';
import { useAuth } from '@/contexts/AuthContext';
import { QrCode } from 'lucide-react';

export default function ClientQR() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex flex-col">
      <PageHeader title="QR Code" showBack />
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        <div className="glass-card p-8 text-center max-w-sm w-full animate-pulse-glow">
          <div className="h-48 w-48 mx-auto rounded-2xl bg-foreground/5 border-2 border-dashed border-primary/30 flex items-center justify-center mb-6">
            <QrCode className="h-24 w-24 text-primary/60" />
          </div>
          <h2 className="text-lg font-bold text-foreground mb-1">{user?.name}</h2>
          <p className="text-sm text-muted-foreground mb-4">Scanează la recepție</p>
          <p className="text-xs text-muted-foreground font-mono bg-muted px-3 py-1.5 rounded-lg inline-block">
            ID: {user?.id?.toUpperCase()}
          </p>
        </div>
      </div>
    </div>
  );
}
