import { useState } from 'react';
import { StatementUpload } from '@/components/StatementUpload';
import { StatementSummary } from '@/components/StatementSummary';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAnalyzeStatement } from '@/hooks/useCreditScore';
import type { StatementAnalysis } from '@/services/api';

const SAMPLE_URL = '/sample-statement.pdf';

type UploadProps = {
  attached: StatementAnalysis | null;
  onUseStatement: (statement: StatementAnalysis) => void;
};

export default function Upload({ attached, onUseStatement }: UploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [sampleError, setSampleError] = useState<string | null>(null);
  const { mutate, data, isPending, error, reset } = useAnalyzeStatement();

  const readSample = async () => {
    setSampleError(null);
    try {
      const response = await fetch(SAMPLE_URL);
      if (!response.ok) throw new Error();
      const blob = await response.blob();
      const sample = new File([blob], 'sample-statement.pdf', { type: 'application/pdf' });
      setFile(sample);
      mutate(sample);
    } catch {
      setSampleError('The sample statement could not be loaded.');
    }
  };

  const result = data ?? attached;
  const isAttached = Boolean(result && result === attached);

  return (
    <div className="max-w-4xl space-y-5">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Bank statement</h1>
        <p className="text-sm text-slate-600">
          Read a statement to check the applicant's income and add it to the credit assessment.
        </p>
      </div>

      <div className="rounded border border-caution-700/30 bg-caution-50 p-3 text-sm text-caution-700">
        <span className="font-semibold">This is a public demo. Do not upload a real bank statement.</span> Use the
        sample statement below. Files are read in memory to produce the summary and are not saved.
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Statement</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-3 rounded border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm">
              <p className="font-medium text-slate-900">Sample statement</p>
              <p className="text-slate-600">
                Three months of a made-up colmado account at a fictional bank.{' '}
                <a href={SAMPLE_URL} download className="text-navy-600 underline hover:text-navy-800">
                  Download the PDF
                </a>
              </p>
            </div>
            <Button type="button" variant="outline" onClick={readSample} disabled={isPending}>
              Read sample statement
            </Button>
          </div>
          {sampleError && <p className="text-sm text-negative-700">{sampleError}</p>}

          <StatementUpload
            selectedFile={file}
            onFileSelected={(selected) => {
              setFile(selected);
              reset();
            }}
          />

          <div className="flex items-center justify-between gap-4 border-t border-slate-200 pt-4">
            <p className="text-xs text-slate-500">
              Text-based PDF, up to 1 MB, at least 28 days of activity. Scanned statements are not supported yet.
            </p>
            <Button type="button" onClick={() => file && mutate(file)} disabled={!file || isPending}>
              {isPending ? 'Reading...' : 'Read statement'}
            </Button>
          </div>

          {error && (
            <div className="rounded border border-negative-700/30 bg-negative-50 p-3 text-sm text-negative-700">
              <p className="font-semibold">The statement could not be read.</p>
              <p className="mt-1">{error.message}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {result && (
        <StatementSummary
          statement={result}
          action={
            <div className="flex flex-col items-end gap-1">
              <Button
                type="button"
                onClick={() => onUseStatement(result)}
                disabled={!result.signals.usable_for_scoring || isAttached}
              >
                {isAttached ? 'Added to assessment' : 'Use in credit assessment'}
              </Button>
              {!result.signals.usable_for_scoring && (
                <span className="text-xs text-slate-500">This statement can't be used in the score. See the notes.</span>
              )}
            </div>
          }
        />
      )}
    </div>
  );
}
