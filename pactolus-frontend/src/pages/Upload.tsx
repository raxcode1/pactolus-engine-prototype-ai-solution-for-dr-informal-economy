import { useState } from 'react';
import { StatementUpload } from '@/components/StatementUpload';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Upload() {
  const [file, setFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="max-w-3xl space-y-5">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Bank statement</h1>
        <p className="text-sm text-slate-600">Attach a recent statement to support the credit assessment.</p>
      </div>

      <div className="rounded border border-caution-700/30 bg-caution-50 p-3 text-sm text-caution-700">
        <span className="font-semibold">Preview only.</span> Statement review is not built yet. The file stays in your
        browser and is not sent to the server.
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Supporting document</CardTitle>
        </CardHeader>
        <CardContent>
          <StatementUpload
            onFileSelected={(selected) => {
              setFile(selected);
              setSubmitted(false);
            }}
          />

          <div className="flex items-center justify-between border-t border-slate-200 pt-4">
            <p className="text-xs text-slate-500">A clear statement with the last three months of activity works best.</p>
            <Button type="button" onClick={() => setSubmitted(true)} disabled={!file}>
              Attach statement
            </Button>
          </div>

          {submitted && file && (
            <p className="rounded border border-positive-700/30 bg-positive-50 p-3 text-sm text-positive-700">
              {file.name} is attached to this preview.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
