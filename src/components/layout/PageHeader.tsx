import { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function PageHeader({ title, children, showBack = false }: { title: string; children?: ReactNode; showBack?: boolean }) {
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-40 bg-background/90 backdrop-blur-lg border-b border-border">
      <div className="flex items-center justify-between px-4 py-3 md:px-6 md:py-4">
        <div className="flex items-center gap-3">
          {showBack && (
            <button onClick={() => navigate(-1)} className="p-1.5 -ml-1.5 rounded-lg hover:bg-muted text-muted-foreground">
              <ArrowLeft className="h-5 w-5" />
            </button>
          )}
          <h1 className="text-lg font-bold text-foreground md:text-xl">{title}</h1>
        </div>
        {children}
      </div>
    </header>
  );
}
