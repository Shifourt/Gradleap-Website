import { useState } from 'react';
import { BookOpen, Download, Truck, FileText, CheckCircle, Package, Clock } from 'lucide-react';
import PDFReader from '@/src/pages/Dashboard/PDFReader';
import { storage } from '../../utils/storage';
import { getMediaUrl } from '../../utils/mediaUrl';

const API_BASE_URL = import.meta.env.VITE_API_URL;

const BookOwnedCard = ({ book }: any) => {
  // 1. DATA EXTRACTION
  const enrollmentId = book.id;
  const bookDetails = book.book || book;

  // 2. PHYSICAL STATUS EXTRACTION (The Fix)
  // The status lives on the enrollment (root object), not the book product
  const shippingStatus = book.shipping_status || "Processing";
  const trackingNumber = book.tracking_number; // Get tracking number if available

  // 3. CHECK DIGITAL STATUS
  const isDigital =
    bookDetails.product_type === 'DIGITAL' ||
    bookDetails.is_digital === true ||
    bookDetails.type === 'EBOOK';

  const [showReader, setShowReader] = useState(false);

  // Reader Config (Digital Only)
  const getReaderConfig = () => {
    const token = storage.getToken();
    return {
      url: `${API_BASE_URL}/my-books/${enrollmentId}/read/`,
      httpHeaders: { 'Authorization': `Token ${token}` },
      withCredentials: true,
    };
  };

  const handleRead = () => {
    setShowReader(true);
  };

  const handleDownload = async () => {
    try {
      const token = storage.getToken();
      const response = await fetch(`${API_BASE_URL}/my-books/${enrollmentId}/download/`, {
        headers: { 'Authorization': `Token ${token}` }
      });
      
      if (!response.ok) throw new Error("Download failed");

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${bookDetails.title.replace(/\s+/g, '_')}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("❌ Download error:", error);
      alert("Failed to download book. Please try again.");
    }
  };

  // Helper: Status Colors & Icons
  const getStatusStyle = (status: string) => {
    const s = status.toLowerCase();
    if (s === 'delivered' || s === 'completed') return { color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-500/10', icon: CheckCircle };
    if (s === 'shipped') return { color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-500/10', icon: Truck };
    return { color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-500/10', icon: Clock };
  };

  const statusStyle = getStatusStyle(shippingStatus);
  const StatusIcon = statusStyle.icon;

  return (
    <>
      <div className="group relative bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2rem] p-5 transition-all duration-500 hover:shadow-xl flex flex-col h-full">

        {/* --- CARD CONTENT --- */}
        <div className="flex gap-5 mb-4">
          <div className="relative shrink-0 w-24 h-36">
            <img
              src={getMediaUrl(bookDetails.thumbnail || bookDetails.image) || null}
              alt={bookDetails.title}
              loading="lazy"
              className="w-full h-full object-cover rounded-xl shadow-md bg-slate-200 dark:bg-slate-800"
            />
            {/* Badge: Shows Digital icon or Physical Package icon */}
            <div className={`absolute -top-2 -right-2 p-1.5 rounded-lg shadow-lg text-white ${isDigital ? 'bg-amber-500' : 'bg-slate-700'}`}>
              {isDigital ? <BookOpen size={12} /> : <Package size={12} />}
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <span className={`text-[9px] font-black uppercase tracking-[0.2em] mb-1 block ${isDigital ? 'text-amber-500' : 'text-slate-500'}`}>
              {isDigital ? 'Digital Edition' : 'Physical Copy'}
            </span>
            <h3 className="text-lg font-black text-slate-900 dark:text-white leading-tight line-clamp-2 mb-2">
              {bookDetails.title}
            </h3>
            <p className="text-xs text-slate-500 line-clamp-2">{bookDetails.author || "GradLeap Author"}</p>
          </div>
        </div>

        {/* --- FOOTER ACTIONS --- */}
        <div className="mt-auto pt-4 border-t border-slate-50 dark:border-slate-800">
          {isDigital ? (
            <div className="flex flex-col gap-2">
              <button
                onClick={handleRead}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-primary dark:hover:bg-primary dark:hover:text-white transition-all active:scale-95"
              >
                <FileText size={14} /> Read Online
              </button>
              <button
                onClick={handleDownload}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 dark:hover:bg-slate-700 transition-all active:scale-95 border border-slate-200 dark:border-slate-700"
              >
                <Download size={14} /> Download PDF
              </button>
            </div>
          ) : (
            // 📦 PHYSICAL BOOK STATUS DISPLAY
            <div className={`flex flex-col gap-2 p-3 rounded-xl ${statusStyle.bg}`}>
              <div className="flex items-center justify-between">
                <span className={`flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${statusStyle.color}`}>
                  <StatusIcon size={14} />
                  {shippingStatus}
                </span>
              </div>

              {/* Show Tracking Number if Shipped/Delivered */}
              {trackingNumber && (
                <div className="flex items-center gap-2 pt-2 border-t border-slate-200 dark:border-slate-700/50">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Track:</span>
                  <span className="text-[10px] font-mono text-slate-600 dark:text-slate-300 select-all">
                    {trackingNumber}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* --- READER MODAL --- */}
      {showReader && (
        <PDFReader
          file={getReaderConfig()}
          title={bookDetails.title}
          onClose={() => setShowReader(false)}
        />
      )}
    </>
  );
};

export default BookOwnedCard;