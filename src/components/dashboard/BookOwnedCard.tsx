import { useState } from 'react';
import { BookOpen, Download, Truck, FileText, Loader2 } from 'lucide-react';
import PDFReader from '@/src/pages/Dashboard/PDFReader';

const API_BASE_URL = import.meta.env.VITE_API_URL; 

const BookOwnedCard = ({ book }: any) => {
  // 1. DATA EXTRACTION
  const enrollmentId = book.id; 
  const bookDetails = book.book || book;

  // 2. CHECK DIGITAL STATUS
  const isDigital = 
    bookDetails.product_type === 'DIGITAL' || 
    bookDetails.is_digital === true ||
    bookDetails.type === 'EBOOK';

  const [showReader, setShowReader] = useState(false);

  // 🚀 CHUNK CONFIGURATION
  // This object tells the PDF engine: "Use this token for EVERY chunk you request"
  const getReaderConfig = () => {
    const token = localStorage.getItem('auth_token'); // Ensure this matches where you save your login token
    return {
      url: `${API_BASE_URL}/my-books/${enrollmentId}/read/`,
      httpHeaders: {
        'Authorization': `Token ${token}`, 
      },
      withCredentials: true,
      // Optional: If your API sends file size, adding it helps the reader know the total size
      // length: bookDetails.file_size, 
    };
  };

  const handleRead = () => {
    // If a direct public preview link exists, use it
    if (bookDetails.preview_url && !bookDetails.file_url) {
      window.open(bookDetails.preview_url, '_blank');
    } else {
      // Open the Reader IMMEDIATELY (no waiting for download)
      setShowReader(true);
    }
  };

  return (
    <>
      <div className="group relative bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2rem] p-5 transition-all duration-500 hover:shadow-xl flex flex-col h-full">
        {/* --- CARD CONTENT --- */}
        <div className="flex gap-5 mb-4">
          <div className="relative shrink-0 w-24 h-36">
            <img 
              src={bookDetails.thumbnail || bookDetails.image} 
              alt={bookDetails.title} 
              className="w-full h-full object-cover rounded-xl shadow-md bg-slate-200 dark:bg-slate-800"
            />
            <div className={`absolute -top-2 -right-2 p-1.5 rounded-lg shadow-lg text-white ${isDigital ? 'bg-amber-500' : 'bg-slate-700'}`}>
              {isDigital ? <BookOpen size={12} /> : <Truck size={12} />}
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
            <div className="flex gap-2">
               <button 
                  onClick={handleRead}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-primary dark:hover:bg-primary dark:hover:text-white transition-all active:scale-95"
                >
                  <FileText size={14} /> Read Now
                </button>
            </div>
          ) : (
              <div className="flex items-center justify-between text-xs font-bold text-slate-500 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl">
                  <span className="flex items-center gap-2"><Truck size={14}/> Status:</span>
                  <span className={`uppercase tracking-wider ${bookDetails.shipping_status === 'DELIVERED' ? 'text-emerald-500' : 'text-amber-500'}`}>
                    {bookDetails.shipping_status || "Processing"}
                  </span>
              </div>
          )}
        </div>
      </div>

      {/* --- READER MODAL --- */}
      {showReader && (
        <PDFReader 
          file={getReaderConfig()} // We pass the config object, not just a string
          title={bookDetails.title} 
          onClose={() => setShowReader(false)} 
        />
      )}
    </>
  );
};

export default BookOwnedCard;