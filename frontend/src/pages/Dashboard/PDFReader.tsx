import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import {
  ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut,
  Loader2, Maximize, Minimize, HardDriveDownload, Bookmark
} from 'lucide-react';
import PDFBookmarks from '../../components/pdfReader/PDFBookmarks';
import { storage } from '../../utils/storage';

// Performance: Point to local worker
// Performance: Point to official CDN worker for version matches
// Switch to UNPKG as Cloudflare is 404ing on specific .mjs versions
pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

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
  const [error, setError] = useState<string | null>(null);
  const [renderTimeout, setRenderTimeout] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showBookmarks, setShowBookmarks] = useState(false);

  // --- SMART CACHING STATE ---
  const [cachedPdf, setCachedPdf] = useState<Blob | string | null>(null);
  const [isDownloadingToCache, setIsDownloadingToCache] = useState(false);

  const storageKey = `gradleap_book_progress_${title.replace(/\s/g, '_')}`;
  const [pageNumber, setPageNumber] = useState(() => {
    const saved = storage.get(storageKey);
    return saved ? parseInt(saved, 10) : 1;
  });

  // Sync reading progress
  useEffect(() => {
    if (pageNumber > 1) storage.set(storageKey, pageNumber.toString());
    
    // 🐕 WATCHDOG: Detect blank page if no progress after 10s
    const timer = setTimeout(() => {
      if (!numPages && !isDownloadingToCache) {
        console.warn("⚠️ PDF rendering timed out. Attempting fallback...");
        setRenderTimeout(true);
      }
    }, 10000);

    return () => clearTimeout(timer);
  }, [pageNumber, storageKey, numPages, isDownloadingToCache]);

  // --- THE MAGIC: BROWSER CACHE API LOGIC ---
  useEffect(() => {
    const loadAndCachePDF = async () => {
      if (typeof file !== 'string') {
        setCachedPdf(file);
        return;
      }

      try {
        setIsDownloadingToCache(true);
        const cache = await caches.open('gradleap-book-cache');

        // 🚀 FIX 1: ignoreSearch prevents signed URL tokens from breaking the cache
        const cachedResponse = await cache.match(file, { ignoreSearch: true });

        if (cachedResponse) {
          console.log("📚 Loading book from local browser cache...");
          const blob = await cachedResponse.blob();

          // 🚀 FIX 2: Create a direct memory URL. It is processed much faster by PDF.js than a raw Blob
          const objectUrl = URL.createObjectURL(blob);
          setCachedPdf(objectUrl);
        } else {
          console.log("📥 Downloading book for the first time...");
          const response = await fetch(file);

          if (response.ok) {
            // Strip query parameters before saving to ensure a clean cache key
            const cleanUrl = file.split('?')[0];
            await cache.put(cleanUrl, response.clone());

            const blob = await response.blob();
            setCachedPdf(URL.createObjectURL(blob));
          } else {
            setCachedPdf(file);
          }
        }
      } catch (error) {
        console.error("Cache system failed:", error);
        setCachedPdf(file);
      } finally {
        setIsDownloadingToCache(false);
      }
    };

    loadAndCachePDF();

    // Cleanup memory when the reader closes
    return () => {
      if (cachedPdf && typeof cachedPdf === 'string' && cachedPdf.startsWith('blob:')) {
        URL.revokeObjectURL(cachedPdf);
      }
    };
  }, [file]);

  // Handlers
  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    setError(null);
    setRenderTimeout(false);
  };

  const onDocumentLoadError = (err: Error) => {
    console.error("❌ Document load error:", err);
    setError(err.message);
    setRenderTimeout(true); // Trigger fallback view
  };
  const changePage = (offset: number) => setPageNumber(prev => Math.min(Math.max(1, prev + offset), numPages || 1));
  const changeScale = (delta: number) => setScale(prev => Math.min(Math.max(0.4, prev + delta), 3.0));

  // --- KEYBOARD NAVIGATION ---
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        changePage(-1);
      } else if (e.key === 'ArrowRight') {
        changePage(1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [numPages]); // We need numPages in closure for changePage to work correctly inside changePage update function if numPages changes, although setPageNumber uses a functional update. Actually, changePage uses setPageNumber functional update but relies on numPages from scope. Let's make sure it's up to date.

  const fitToWidth = () => {
    if (containerRef.current) {
      const containerWidth = containerRef.current.clientWidth;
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
    disableRange: false, // Keep this false so react-pdf can still chunk if needed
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
          <button onClick={() => changeScale(-0.2)} className="p-2 hover:bg-white/10 rounded-xl transition-colors"><ZoomOut size={18} /></button>
          <div className="h-4 w-px bg-white/10" />
          <button onClick={fitToWidth} className="px-3 text-[10px] font-black uppercase tracking-tighter hover:text-primary transition-colors">Fit Width</button>
          <div className="h-4 w-px bg-white/10" />
          <button onClick={() => changeScale(0.2)} className="p-2 hover:bg-white/10 rounded-xl transition-colors"><ZoomIn size={18} /></button>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 flex-1 justify-end">
          {/* Bookmark Button */}
          <button
            onClick={() => setShowBookmarks(!showBookmarks)}
            className={`p-2 rounded-full transition-all ${showBookmarks ? 'bg-primary text-white' : 'hover:bg-white/10 text-slate-400 hover:text-white'
              }`}
            title="Bookmarks"
          >
            <Bookmark size={20} />
          </button>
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
          {/* Show custom downloading state during initial caching */}
          {isDownloadingToCache ? (
            <div className="flex flex-col items-center justify-center h-[70vh] gap-4">
              <HardDriveDownload className="animate-bounce text-primary" size={48} />
              <h3 className="text-white font-black text-xl tracking-tight">Downloading Book</h3>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] max-w-xs text-center">
                Saving to your browser for instant offline access next time...
              </p>
            </div>
          ) : (
            <Document
              file={renderTimeout ? (file.url || file) : (cachedPdf || file)} // 🚀 FALLBACK TO RAW URL IF CACHE FAILS OR TIMEOUTS
              onLoadSuccess={onDocumentLoadSuccess}
              onLoadError={onDocumentLoadError}
              options={options}
              loading={
                <div className="flex flex-col items-center justify-center h-[70vh] gap-4">
                  <Loader2 className="animate-spin text-primary" size={48} />
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">
                    {renderTimeout ? 'Retrying Connection...' : 'Rendering Pages...'}
                  </p>
                </div>
              }
            >
              <Page
                pageNumber={pageNumber}
                scale={scale}
                renderTextLayer={true}
                renderAnnotationLayer={false}
                className="border-[12px] border-slate-900 rounded-sm"
                loading={<div className="w-[600px] h-[800px] bg-slate-900 animate-pulse rounded-lg" />}
              />
            </Document>
          )}
        </div>
      </main>

      {/* NEW COMPONENT RENDER */}
      <PDFBookmarks
        bookTitle={title}
        currentPage={pageNumber}
        onGoToPage={setPageNumber}
        isOpen={showBookmarks}
        onClose={() => setShowBookmarks(false)}
      />

      {/* --- 3. BOTTOM NAVIGATION (Pinned) --- */}
      <footer className="h-20 bg-slate-900 border-t border-white/5 px-6 flex flex-col justify-center gap-2 z-30">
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