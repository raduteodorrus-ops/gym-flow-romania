import { useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { useTranslation } from '@/i18n/useTranslation';
import { Search, UserCircle } from 'lucide-react';

const members = [
  { name: 'Ioana Popa', plan: 'Nelimitat 30 Zile', status: 'active' },
  { name: 'Mihai Radu', plan: 'Pachet 10 Ședințe', status: 'active' },
  { name: 'Ana Dragomir', plan: 'Nelimitat 30 Zile', status: 'expired' },
];

export default function ReceptionLookup() {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const filtered = search ? members.filter(m => m.name.toLowerCase().includes(search.toLowerCase())) : members;

  return (
    <div>
      <PageHeader title={t('nav.lookup')} />
      <div className="px-4 py-4 space-y-4 md:px-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-muted border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            placeholder={t('common.search')} />
        </div>
        <div className="space-y-2">
          {filtered.map(m => (
            <div key={m.name} className="glass-card p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <UserCircle className="h-9 w-9 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-foreground">{m.name}</p>
                  <p className="text-xs text-muted-foreground">{m.plan}</p>
                </div>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${m.status === 'active' ? 'bg-primary/10 text-primary' : 'bg-destructive/10 text-destructive'}`}>
                {m.status === 'active' ? 'Activ' : 'Expirat'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
