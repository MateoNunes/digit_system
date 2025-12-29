
import React, { useRef } from 'react';
import { Upload, FileText, X, FileCode, FileType } from 'lucide-react';

interface FileUploaderProps {
  label: string;
  file: File | null;
  onFileSelect: (file: File) => void;
  onClear: () => void;
}

const FileUploader: React.FC<FileUploaderProps> = ({ label, file, onFileSelect, onClear }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  const getFileIcon = () => {
    if (!file) return <Upload className="w-10 h-10 text-slate-400 dark:text-slate-600 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors" />;
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (ext === 'pdf') return <FileType className="w-8 h-8 text-red-500" />;
    if (ext === 'docx') return <FileText className="w-8 h-8 text-blue-500" />;
    return <FileCode className="w-8 h-8 text-cyan-600 dark:text-cyan-400" />;
  };

  return (
    <div className="flex-1 flex flex-col gap-4">
      <h3 className="text-xs font-mono text-slate-500 uppercase tracking-[0.2em]">{label}</h3>
      <div 
        onClick={() => !file && inputRef.current?.click()}
        className={`relative h-48 rounded-lg border-2 border-dashed flex flex-col items-center justify-center transition-all cursor-pointer group
          ${file 
            ? 'border-cyan-500/50 bg-cyan-50/50 dark:bg-cyan-500/5' 
            : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-cyan-300 dark:hover:border-cyan-500/30 hover:bg-slate-50 dark:hover:bg-slate-900'
          }`}
      >
        <input 
          type="file" 
          ref={inputRef} 
          onChange={handleFileChange} 
          className="hidden" 
          accept=".txt,.pdf,.docx,.doc,.md,.js,.py,.json"
        />
        
        {file ? (
          <div className="flex flex-col items-center animate-in fade-in zoom-in duration-300">
            <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full mb-3">
              {getFileIcon()}
            </div>
            <p className="text-slate-800 dark:text-slate-200 font-medium text-sm px-4 text-center">{file.name}</p>
            <p className="text-slate-500 text-xs mt-1">{(file.size / 1024).toFixed(1)} KB</p>
            <button 
              onClick={(e) => { e.stopPropagation(); onClear(); }}
              className="absolute top-4 right-4 p-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-red-500 transition-all"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center group-hover:scale-105 transition-transform">
            {getFileIcon()}
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mt-4">点击上传文件</p>
            <p className="text-slate-400 dark:text-slate-600 text-[10px] mt-2 font-mono uppercase tracking-widest">支持 PDF • WORD • TEXT • 代码文件</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FileUploader;
