import { useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { useTranslation } from '@/i18n/useTranslation';
import { Search, MoreVertical, UserCircle } from 'lucide-react';

const members = [
  { id: '1', name: 'Ioana Popa', email: 'ioana@email.com', plan: 'Nelimitat 30 Zile', status: 'active', location: 'Lupeni' },
  { id: '2', name: 'Mihai Radu', email: 'mihai@email.com', plan: 'Pachet 10 Ședințe', status: 'active', location: 'Vulcan' },
  { id: '3', name: 'Ana Dragomir', email: 'ana@email.com', plan: 'Nelimitat 30 Zile', status: 'expired', location: 'Petroșani' },
  { id: '4', name: 'Cristian Barbu', email: 'cristian@email.com', plan: 'Toate Locațiile', status: 'active', location: 'Lupeni' },
  { id: '5', name: 'Diana Stoica', email: 'diana@email.com', plan: 'Pachet 20 Ședințe', status: 'active', location: 'Vulcan' },
];

export default function AdminMembers() {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const filtered = members.filter(m => m.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <PageHeader title={t('nav.members')} />
      <div className="px-4 py-4 space-y-4 md:px-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-muted border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            placeholder={t('common.search')} />
        </div>
        <div className="space-y-2">
          {filtered.map(m => (
            <div key={m.id} className="glass-card p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <UserCircle className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{m.name}</p>
                  <p className="text-xs text-muted-foreground">{m.plan} • {m.location}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${m.status === 'active' ? 'bg-primary/10 text-primary' : 'bg-destructive/10 text-destructive'}`}>
                  {m.status === 'active' ? 'Activ' : 'Expirat'}
                </span>
                <button className="p-1 text-muted-foreground hover:text-foreground"><MoreVertical className="h-4 w-4" /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
