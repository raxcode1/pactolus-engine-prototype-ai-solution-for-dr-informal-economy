import { useState } from 'react';
import Dashboard from '@/pages/Dashboard';
import Upload from '@/pages/Upload';
import { cn } from '@/lib/utils';
import type { StatementAnalysis } from '@/services/api';

type View = 'assessment' | 'documents';

const tabs: { id: View; label: string }[] = [
  { id: 'assessment', label: 'Credit assessment' },
  { id: 'documents', label: 'Documents' },
];

export default function App() {
  const [activeView, setActiveView] = useState<View>('assessment');
  const [statement, setStatement] = useState<StatementAnalysis | null>(null);

  return (
    <div className="flex min-h-screen flex-col bg-[#f4f6f8] text-slate-800">
      <header className="bg-navy-800 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
          <div className="flex items-baseline gap-3">
            <span className="text-lg font-semibold tracking-tight">Pactolus</span>
            <span className="hidden text-sm text-navy-200 sm:inline">Small business credit</span>
          </div>
          <span className="text-xs text-navy-200">Demo environment</span>
        </div>
        <nav className="border-t border-navy-700 bg-navy-700">
          <div className="mx-auto flex max-w-6xl gap-1 px-4 md:px-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveView(tab.id)}
                aria-current={activeView === tab.id ? 'page' : undefined}
                className={cn(
                  'border-b-2 px-3 py-2.5 text-sm font-medium transition-colors',
                  activeView === tab.id
                    ? 'border-white text-white'
                    : 'border-transparent text-navy-200 hover:text-white',
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 md:px-6">
        {/* Both pages stay mounted so the form and the statement survive a tab switch. */}
        <div hidden={activeView !== 'assessment'}>
          <Dashboard
            statement={statement}
            onRemoveStatement={() => setStatement(null)}
            onAddStatement={() => setActiveView('documents')}
          />
        </div>
        <div hidden={activeView !== 'documents'}>
          <Upload
            attached={statement}
            onUseStatement={(next) => {
              setStatement(next);
              setActiveView('assessment');
            }}
          />
        </div>
      </main>

      <footer className="border-t border-slate-300 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-4 text-xs text-slate-500 md:px-6">
          Pactolus is a portfolio prototype. Scores are illustrative and are not a lending decision.
        </div>
      </footer>
    </div>
  );
}
