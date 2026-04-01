import { PageHeader } from '@/components/layout/PageHeader';
import { Bell, CheckCircle } from 'lucide-react';

const notifications = [
  { id: '1', title: '5 abonamente expiră mâine', message: 'Verifică membrii și trimite notificări de reînnoire.', type: 'warning' as const, read: false },
  { id: '2', title: 'Antrenor nou adăugat', message: 'Raluca Vasile a fost adăugată la locația Vulcan.', type: 'info' as const, read: true },
  { id: '3', title: 'Plată eșuată', message: 'Plata pentru Cristian Barbu a eșuat. Contactați clientul.', type: 'error' as const, read: false },
];

export default function AdminNotifications() {
  return (
    <div>
      <PageHeader title="Notificări" />
      <div className="px-4 py-4 space-y-2 md:px-6">
        {notifications.map(n => (
          <div key={n.id} className={`glass-card p-4 flex items-start gap-3 ${!n.read ? 'border-primary/30' : ''}`}>
            <div className={`h-9 w-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
              n.type === 'warning' ? 'bg-warning/10' : n.type === 'error' ? 'bg-destructive/10' : 'bg-info/10'
            }`}>
              <Bell className={`h-4 w-4 ${
                n.type === 'warning' ? 'text-warning' : n.type === 'error' ? 'text-destructive' : 'text-info'
              }`} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-foreground">{n.title}</p>
                {n.read && <CheckCircle className="h-3.5 w-3.5 text-muted-foreground" />}
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">{n.message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
