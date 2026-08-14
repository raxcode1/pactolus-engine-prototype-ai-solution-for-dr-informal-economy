import { useState } from 'react';
import { CheckCircle2, FileWarning, ShieldCheck } from 'lucide-react';
import { StatementUpload } from '@/components/StatementUpload';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Upload() {
  const [file, setFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleUpload = () => {
    if (!file) return;
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8 p-6">
      <header className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Document review</p>
        <h1 className="text-3xl font-bold text-slate-900">Upload your bank statement</h1>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Supporting document</CardTitle>
        </CardHeader>
        <CardContent>
          <StatementUpload onFileSelected={setFile} />

          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-brand-50 p-2 text-brand-700">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="font-medium text-slate-800">Secure document intake</p>
                <p className="text-sm text-slate-600">Files are processed as PDF uploads for statement review.</p>
              </div>
            </div>

            <Button type="button" variant="success" onClick={handleUpload} disabled={!file}>
              Submit statement
            </Button>
          </div>

          {submitted && (
            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800">
              <CheckCircle2 className="h-5 w-5" />
              <div>
                <p className="font-semibold">Document received</p>
                <p className="text-sm">Your statement has been queued for automated risk review.</p>
              </div>
            </div>
          )}

          {!file && (
            <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
              Tip: try a PDF file with recent transaction activity to get a more realistic review.
            </div>
          )}
        </CardContent>
      </Card>

      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
        <div className="mb-2 flex items-center gap-2 font-semibold">
          <FileWarning className="h-4 w-4" />
          Important
        </div>
        <p>
          Please upload a clear PDF statement showing recent cash flows, deposits, and transaction activity to improve the assessment quality.
        </p>
      </div>
    </div>
  );
}
