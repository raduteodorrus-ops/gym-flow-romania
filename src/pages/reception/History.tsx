import { PageHeader } from '@/components/layout/PageHeader';
import { demoCheckIns } from '@/data/mockData';
import { ScanLine, Clock } from 'lucide-react';

export default function ReceptionHistory() {
  return (
    <div>
      <PageHeader title="Istoric Scanări" />
      <div className="px-4 py-4 space-y-2 md:px-6">
        {[...demoCheckIns, ...demoCheckIns].map((ci, i) => (
          <div key={`${ci.id}-${i}`} className="glass-card p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center">
                <ScanLine className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Ioana Popa</p>
                <p className="text-xs text-muted-foreground">{ci.method === 'qr' ? 'QR Code' : 'Manual'}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              {new Date(ci.timestamp).toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
