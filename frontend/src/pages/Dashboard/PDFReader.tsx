import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import { 
  ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut, 
  Loader2, Maximize, Minimize, Expand, Type
} from 'lucide-react';

// Performance: Point to local worker
pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js';

import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

interface PDFReaderProps {
  file: any;
  title: string;
  onClose: () => void;
}

const PDFReader: React.FC<PDFReaderProps> = ({ file, title, onClose }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [numPages, setNumPages] = useState<number | null>(null);
  const [scale, setScale] = useState(1.0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  const storageKey = `gradleap_book_progress_${title.replace(/\s/g, '_')}`;
  const [pageNumber, setPageNumber] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? parseInt(saved, 10) : 1;
  });

  // Sync progress
  useEffect(() => {
    if (pageNumber > 1) localStorage.setItem(storageKey, pageNumber.toString());
  }, [pageNumber, storageKey]);

  // Handlers
  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => setNumPages(numPages);
  const changePage = (offset: number) => setPageNumber(prev => Math.min(Math.max(1, prev + offset), numPages || 1));
  const changeScale = (delta: number) => setScale(prev => Math.min(Math.max(0.4, prev + delta), 3.0));
  
  const fitToWidth = () => {
    if (containerRef.current) {
        const containerWidth = containerRef.current.clientWidth;
        // Standard PDF is ~600px, so we calculate the ratio
        const newScale = (containerWidth - 80) / 600; 
        setScale(newScale);
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const options = useMemo(() => ({
    cMapUrl: '/cmaps/',
    cMapPacked: true,
    disableRange: false,
    disableStream: false,
  }), []);

  return (
    <div className="fixed inset-0 z-[100] bg-slate-950 flex flex-col h-screen overflow-hidden select-none">
      
      {/* --- 1. TOP TOOLBAR --- */}
      <header className="h-16 flex items-center justify-between px-6 bg-slate-900 border-b border-white/5 text-white z-30 shadow-2xl">
        <div className="flex items-center gap-4 flex-1 min-w-0">
           <div className="truncate">
             <h2 className="text-sm font-black truncate max-w-[200px] md:max-w-md uppercase tracking-tight" title={title}>
               {title}
             </h2>
             <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                GradLeap Digital Library
             </p>
           </div>
        </div>

        {/* Center Controls: Zoom */}
        <div className="hidden lg:flex items-center gap-2 bg-black/30 p-1 rounded-2xl border border-white/5">
             <button onClick={() => changeScale(-0.2)} className="p-2 hover:bg-white/10 rounded-xl transition-colors"><ZoomOut size={18}/></button>
             <div className="h-4 w-px bg-white/10" />
             <button onClick={fitToWidth} className="px-3 text-[10px] font-black uppercase tracking-tighter hover:text-primary transition-colors">Fit Width</button>
             <div className="h-4 w-px bg-white/10" />
             <button onClick={() => changeScale(0.2)} className="p-2 hover:bg-white/10 rounded-xl transition-colors"><ZoomIn size={18}/></button>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 flex-1 justify-end">
          <button onClick={toggleFullscreen} className="p-3 hover:bg-white/5 rounded-full text-slate-400 hover:text-white transition-all">
            {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
          </button>
          <button onClick={onClose} className="p-3 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-2xl transition-all ml-2">
            <X size={20} />
          </button>
        </div>
      </header>

      {/* --- 2. MAIN READING AREA --- */}
      <main 
        ref={containerRef}
        className="flex-1 overflow-y-auto overflow-x-hidden bg-slate-950 relative flex justify-center custom-scrollbar"
      >
        {/* kindle-style tap zones for page turning */}
        <button 
            onClick={() => changePage(-1)}
            className="absolute left-0 top-0 bottom-0 w-20 z-20 flex items-center justify-center opacity-0 hover:opacity-100 bg-gradient-to-r from-black/40 to-transparent transition-opacity disabled:hidden"
            disabled={pageNumber <= 1}
        >
            <ChevronLeft size={40} className="text-white/50" />
        </button>

        <button 
            onClick={() => changePage(1)}
            className="absolute right-0 top-0 bottom-0 w-20 z-20 flex items-center justify-center opacity-0 hover:opacity-100 bg-gradient-to-l from-black/40 to-transparent transition-opacity disabled:hidden"
            disabled={pageNumber >= (numPages || 0)}
        >
            <ChevronRight size={40} className="text-white/50" />
        </button>

        <div className="py-10 transition-transform duration-300 ease-out shadow-2xl">
            <Document
                file={file}
                onLoadSuccess={onDocumentLoadSuccess}
                options={options}
                loading={
                    <div className="flex flex-col items-center justify-center h-[70vh] gap-4">
                        <Loader2 className="animate-spin text-primary" size={48} />
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Streaming Fragments...</p>
                    </div>
                }
            >
                <Page 
                    pageNumber={pageNumber} 
                    scale={scale} 
                    renderTextLayer={true} // Enabled for selecting text to study
                    renderAnnotationLayer={false}
                    className="border-[12px] border-slate-900 rounded-sm"
                    loading={<div className="w-[600px] h-[800px] bg-slate-900 animate-pulse rounded-lg" />}
                />
            </Document>
        </div>
      </main>

      {/* --- 3. BOTTOM NAVIGATION (Pinned) --- */}
      <footer className="h-20 bg-slate-900 border-t border-white/5 px-6 flex flex-col justify-center gap-2 z-30">
        {/* Progress Slider */}
        <div className="max-w-3xl mx-auto w-full flex items-center gap-4">
            <span className="text-[10px] font-black text-slate-500 w-8">1</span>
            <input 
                type="range"
                min={1}
                max={numPages || 1}
                value={pageNumber}
                onChange={(e) => setPageNumber(parseInt(e.target.value))}
                className="flex-1 h-1.5 bg-slate-800 rounded-full appearance-none cursor-pointer accent-primary"
            />
            <span className="text-[10px] font-black text-slate-500 w-8 text-right">{numPages || '--'}</span>
        </div>

        {/* Page Info & Quick Nav */}
        <div className="flex items-center justify-center gap-8">
            <button 
                onClick={() => changePage(-1)}
                disabled={pageNumber <= 1}
                className="text-slate-400 hover:text-primary disabled:opacity-20 transition-colors"
            >
                <ChevronLeft size={28} />
            </button>
            
            <div className="flex items-baseline gap-1">
                <span className="text-xl font-black text-white">{pageNumber}</span>
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">/ {numPages || '--'}</span>
            </div>

            <button 
                onClick={() => changePage(1)}
                disabled={pageNumber >= (numPages || 0)}
                className="text-slate-400 hover:text-primary disabled:opacity-20 transition-colors"
            >
                <ChevronRight size={28} />
            </button>
        </div>
      </footer>

      {/* Internal Custom CSS for the Scrollbar */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: #020617; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #334155; }
      `}</style>
    </div>
  );
};

export default PDFReader;