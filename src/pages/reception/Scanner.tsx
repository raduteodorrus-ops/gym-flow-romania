import { useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Camera, Search, CheckCircle, UserCircle } from 'lucide-react';

export default function ReceptionScanner() {
  const [lastScan, setLastScan] = useState<string | null>(null);

  return (
    <div className="min-h-screen flex flex-col">
      <PageHeader title="Scanner QR" />
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-6">
        <div className="w-full max-w-sm">
          <div className="aspect-square rounded-2xl bg-muted/50 border-2 border-dashed border-primary/30 flex flex-col items-center justify-center mb-6 relative overflow-hidden">
            <Camera className="h-16 w-16 text-primary/40 mb-3" />
            <p className="text-sm text-muted-foreground">Camera activă</p>
            <div className="absolute inset-x-8 top-1/2 h-0.5 bg-primary/50 animate-pulse" />
          </div>

          {lastScan && (
            <div className="glass-card p-4 flex items-center gap-3 mb-4 border-primary/30">
              <CheckCircle className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm font-semibold text-foreground">Check-in confirmat</p>
                <p className="text-xs text-muted-foreground">{lastScan}</p>
              </div>
            </div>
          )}

          <div className="glass-card p-4">
            <p className="text-xs text-muted-foreground mb-2">Sau caută manual:</p>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-muted border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="Nume sau email membru..."
                onKeyDown={e => { if (e.key === 'Enter') setLastScan('Ioana Popa — 12:34'); }} />
            </div>
          </div>

          <button onClick={() => setLastScan('Ioana Popa — ' + new Date().toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit' }))}
            className="w-full mt-4 py-3 rounded-xl gradient-primary text-primary-foreground font-semibold text-sm flex items-center justify-center gap-2">
            <UserCircle className="h-4 w-4" /> Simulează Scanare
          </button>
        </div>
      </div>
    </div>
  );
}
