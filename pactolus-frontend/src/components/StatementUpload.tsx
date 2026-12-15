import { useState } from 'react';
import { FileText } from 'lucide-react';

const MAX_BYTES = 1024 * 1024;

type StatementUploadProps = {
  selectedFile: File | null;
  onFileSelected: (file: File) => void;
};

export function StatementUpload({ selectedFile, onFileSelected }: StatementUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleFile = (file: File | null) => {
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setMessage('Only PDF files are accepted.');
      return;
    }
    if (file.size > MAX_BYTES) {
      setMessage('The file is larger than 1 MB.');
      return;
    }
    setMessage(null);
    onFileSelected(file);
  };

  return (
    <div className="space-y-3">
      <label
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setIsDragging(false);
          handleFile(event.dataTransfer.files?.[0] ?? null);
        }}
        className={`flex cursor-pointer items-center gap-4 rounded border border-dashed p-5 transition-colors ${
          isDragging ? 'border-navy-600 bg-navy-50' : 'border-slate-400 bg-slate-50 hover:border-navy-600'
        }`}
      >
        <input
          type="file"
          accept="application/pdf"
          className="sr-only"
          onChange={(event) => {
            handleFile(event.target.files?.[0] ?? null);
            event.target.value = '';
          }}
        />
        <FileText className="h-6 w-6 shrink-0 text-slate-500" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-slate-900">
            {selectedFile ? selectedFile.name : 'Select a PDF statement'}
          </p>
          <p className="text-xs text-slate-500">
            {selectedFile
              ? `${(selectedFile.size / 1024).toFixed(0)} KB`
              : 'Drag the file here or click to browse. PDF only.'}
          </p>
        </div>
        <span className="rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800">
          Browse
        </span>
      </label>
      {message && <p className="text-sm text-negative-700">{message}</p>}
    </div>
  );
}
