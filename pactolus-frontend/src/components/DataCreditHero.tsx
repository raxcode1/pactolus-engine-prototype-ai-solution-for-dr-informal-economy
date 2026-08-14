import { ArrowRight, BarChart3, FileText, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function DataCreditHero() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 text-white shadow-soft md:p-8">
      <div className="grid gap-6 md:grid-cols-[1.3fr_0.7fr] md:items-center">
        <div>
          <p className="mb-3 inline-flex items-center rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.22em] text-slate-200">
            Data Credit
          </p>
          <h2 className="text-3xl font-bold md:text-4xl">A clearer path to business credit for everyday entrepreneurs.</h2>
          <p className="mt-4 max-w-xl text-sm text-slate-300 md:text-base">
            Pactolus Engine AI transforms daily business signals into a simple, understandable credit score for users who need a fairer chance to grow.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="success" className="!bg-brand-500 hover:!bg-brand-600">
              Check score
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="secondary" className="!bg-white/10 !text-white hover:!bg-white/15">
              Upload statement
            </Button>
          </div>
        </div>

        <div className="grid gap-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
            <div className="mb-2 flex items-center gap-2 text-brand-300">
              <BarChart3 className="h-4 w-4" />
              <span className="text-sm font-medium">Visible score</span>
            </div>
            <div className="text-3xl font-bold">642</div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
            <div className="mb-2 flex items-center gap-2 text-brand-300">
              <ShieldCheck className="h-4 w-4" />
              <span className="text-sm font-medium">Risk band</span>
            </div>
            <div className="text-xl font-semibold">Medium risk</div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
            <div className="mb-2 flex items-center gap-2 text-brand-300">
              <FileText className="h-4 w-4" />
              <span className="text-sm font-medium">Documents</span>
            </div>
            <div className="text-xl font-semibold">PDF reviewed</div>
          </div>
        </div>
      </div>
    </section>
  );
}
