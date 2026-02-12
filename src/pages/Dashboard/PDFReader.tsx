import React, { useState, useEffect, useMemo } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut, Loader2, Save } from 'lucide-react';

// 🚀 PERFORMANCE: Point to the local worker file (Ensure this file is in your public/ folder)
pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

// 🚀 STYLES: Essential for correct rendering
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

interface PDFReaderProps {
  file: any; // Accepts the complex config object (URL + Headers)
  title: string;
  onClose: () => void;
}

const PDFReader: React.FC<PDFReaderProps> = ({ file, title, onClose }) => {
  // --- STATE ---
  const [numPages, setNumPages] = useState<number | null>(null);
  const [scale, setScale] = useState(1.0);
  
  // 💾 FEATURE: Resume Reading (Auto-Save)
  const storageKey = `gradleap_book_progress_${title.replace(/\s/g, '_')}`;
  const [pageNumber, setPageNumber] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? parseInt(saved, 10) : 1;
  });

  useEffect(() => {
    if (pageNumber > 1) {
      localStorage.setItem(storageKey, pageNumber.toString());
    }
  }, [pageNumber, storageKey]);

  // --- HANDLERS ---
  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
  }

  const changePage = (offset: number) => {
    setPageNumber(prev => Math.min(Math.max(1, prev + offset), numPages || 1));
  };

  const changeScale = (delta: number) => {
    setScale(prev => Math.min(Math.max(0.5, prev + delta), 2.5));
  };

  // 🚀 CRITICAL: Configuration for "Streaming / Chunking"
  const options = useMemo(() => ({
    cMapUrl: '/cmaps/',
    cMapPacked: true,
    // Enable Range Requests (Fetch in chunks)
    disableRange: false,
    disableStream: false,
    // Try to fetch the first 64KB immediately to show Page 1
    rangeChunkSize: 65536, 
  }), []);

  // ⌨️ ACCESSIBILITY: Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') changePage(1);
      if (e.key === 'ArrowLeft') changePage(-1);
      if (e.key === 'Escape') onClose();
      if (e.key === '=' || e.key === '+') changeScale(0.1);
      if (e.key === '-') changeScale(-0.1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [numPages]);

  return (
    <div className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-xl flex flex-col h-screen animate-in fade-in duration-300">
      
      {/* --- HEADER --- */}
      <div className="flex items-center justify-between px-6 py-4 bg-slate-900 border-b border-slate-800 text-white shrink-0 shadow-lg z-10">
        <div className="flex items-center gap-4 min-w-0">
           <div className="bg-primary/20 p-2 rounded-lg">
             <Save size={18} className="text-primary" />
           </div>
           <div>
             <h2 className="text-sm font-bold truncate max-w-[150px] md:max-w-md" title={title}>
               {title}
             </h2>
             <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">
               {numPages ? `Page ${pageNumber} of ${numPages}` : 'Connecting to Server...'}
             </span>
           </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-1 bg-slate-800 p-1 rounded-lg border border-slate-700">
             <button onClick={() => changeScale(-0.1)} className="p-1.5 hover:bg-slate-700 rounded"><ZoomOut size={16}/></button>
             <span className="text-[10px] font-mono w-10 text-center font-bold">{Math.round(scale * 100)}%</span>
             <button onClick={() => changeScale(0.1)} className="p-1.5 hover:bg-slate-700 rounded"><ZoomIn size={16}/></button>
          </div>
          <button onClick={onClose} className="p-2 bg-slate-800 hover:bg-red-500/20 hover:text-red-500 rounded-full border border-slate-700 transition-all">
            <X size={20} />
          </button>
        </div>
      </div>

      {/* --- DOCUMENT CANVAS --- */}
      <div 
        className="flex-1 overflow-auto flex justify-center p-4 md:p-8 bg-black/50 relative cursor-grab active:cursor-grabbing" 
        onClick={(e) => e.stopPropagation()}
      >
        <Document
          file={file} // 👈 The magic happens here (URL + Headers passed together)
          onLoadSuccess={onDocumentLoadSuccess}
          options={options} // 👈 Enables chunking
          loading={
            <div className="flex flex-col items-center justify-center mt-32 space-y-4">
              <Loader2 className="animate-spin text-primary" size={48} />
              <p className="text-slate-400 text-xs font-black uppercase tracking-[0.2em]">
                Streaming Content...
              </p>
            </div>
          }
          error={
             <div className="flex flex-col items-center mt-32 text-red-400">
               <span className="text-lg font-bold">Failed to load Book</span>
               <span className="text-xs opacity-70">Check internet or backend Range support.</span>
             </div>
          }
          className="shadow-2xl"
        >
          {/* Only render the current page for speed */}
          <Page 
             pageNumber={pageNumber} 
             scale={scale} 
             renderTextLayer={false} // Disable for performance
             renderAnnotationLayer={false}
             className="shadow-2xl border border-slate-800 bg-white"
             loading={
               <div className="w-[500px] h-[700px] bg-white/5 animate-pulse rounded flex items-center justify-center">
                 <Loader2 className="animate-spin text-slate-600" size={32}/>
               </div>
             }
          />
        </Document>
      </div>

      {/* --- BOTTOM NAV --- */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <div className="bg-slate-900/90 backdrop-blur-md text-white px-2 py-2 rounded-2xl shadow-2xl flex items-center gap-4 border border-slate-700/50 ring-1 ring-white/10">
          <button 
             onClick={() => changePage(-1)} 
             disabled={pageNumber <= 1}
             className="p-3 hover:bg-white/10 rounded-xl disabled:opacity-30 transition-all"
          >
            <ChevronLeft size={24} />
          </button>
          
          <span className="font-black text-lg w-8 text-center">{pageNumber}</span>

          <button 
             onClick={() => changePage(1)} 
             disabled={pageNumber >= (numPages || 0)}
             className="p-3 hover:bg-white/10 rounded-xl disabled:opacity-30 transition-all"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

    </div>
  );
};

export default PDFReader;