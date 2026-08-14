import { useState } from 'react';
import { LayoutDashboard, UploadCloud } from 'lucide-react';
import Dashboard from '@/pages/Dashboard';
import Upload from '@/pages/Upload';
import { Button } from '@/components/ui/button';

export default function App() {
  const [activeView, setActiveView] = useState<'dashboard' | 'upload'>('dashboard');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 md:px-6">
        <header className="rounded-3xl border border-slate-200 bg-white/90 p-4 shadow-soft backdrop-blur-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-brand-600">Pactolus Engine AI</p>
              <h1 className="mt-1 text-2xl font-bold text-slate-900">Data Credit Workspace</h1>
            </div>

            <nav className="flex gap-2">
              <Button
                variant={activeView === 'dashboard' ? 'success' : 'secondary'}
                onClick={() => setActiveView('dashboard')}
              >
                <LayoutDashboard className="mr-2 h-4 w-4" />
                Dashboard
              </Button>
              <Button
                variant={activeView === 'upload' ? 'success' : 'secondary'}
                onClick={() => setActiveView('upload')}
              >
                <UploadCloud className="mr-2 h-4 w-4" />
                Upload
              </Button>
            </nav>
          </div>
        </header>

        {activeView === 'dashboard' ? <Dashboard /> : <Upload />}
      </div>
    </div>
  );
}
