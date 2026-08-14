import { useMemo, useState } from 'react';
import { UploadCloud, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

type StatementUploadProps = {
  onFileSelected?: (file: File) => void;
};

export function StatementUpload({ onFileSelected }: StatementUploadProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const fileLabel = useMemo(() => {
    if (!selectedFile) return 'No file selected';
    return selectedFile.name;
  }, [selectedFile]);

  const handleFile = (file: File | null) => {
    if (!file) return;
    if (file.type !== 'application/pdf') {
      alert('Please upload a PDF file only.');
      return;
    }
    setSelectedFile(file);
    onFileSelected?.(file);
  };

  return (
    <div className="space-y-4">
      <label
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setIsDragging(false);
          const file = event.dataTransfer.files?.[0] ?? null;
          handleFile(file);
        }}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed p-8 text-center transition ${
          isDragging ? 'border-brand-500 bg-brand-50' : 'border-slate-300 bg-slate-50 hover:border-brand-400'
        }`}
      >
        <input
          type="file"
          accept="application/pdf"
          onChange={(event) => handleFile(event.target.files?.[0] ?? null)}
        />

        <div className="mb-3 rounded-full bg-white p-3 text-brand-600 shadow-sm">
          <UploadCloud className="h-7 w-7" />
        </div>

        <div className="space-y-1">
          <p className="text-base font-semibold text-slate-900">Upload bank statement</p>
          <p className="text-sm text-slate-500">Drag and drop a PDF or click to browse</p>
        </div>
      </label>

      <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-3">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-amber-50 p-2 text-amber-600">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-800">Selected file</p>
            <p className="text-xs text-slate-500">{fileLabel}</p>
          </div>
        </div>

        <Button type="button" variant="secondary" size="sm">
          Choose PDF
        </Button>
      </div>
    </div>
  );
}
