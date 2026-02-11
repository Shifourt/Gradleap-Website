import { BookOpen, Download, Truck, FileText } from 'lucide-react';

const BookOwnedCard = ({ book }: any) => {
  // Determine if it is digital or physical based on your data structure
  // This is a guess based on standard patterns; adjust 'is_digital' to match your API
  const isDigital = book.file_url || book.preview_url || book.is_digital; 

  return (
    <div className="group relative bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2rem] p-5 transition-all duration-500 hover:shadow-xl flex flex-col h-full">
      <div className="flex gap-5 mb-4">
        {/* Cover */}
        <div className="relative shrink-0 w-24 h-36">
          <img 
            src={book.thumbnail || book.image || book.cover_image} 
            alt={book.title} 
            className="w-full h-full object-cover rounded-xl shadow-md group-hover:scale-105 transition-transform duration-300"
          />
          <div className={`absolute -top-2 -right-2 p-1.5 rounded-lg shadow-lg text-white ${isDigital ? 'bg-amber-500' : 'bg-slate-700'}`}>
            {isDigital ? <BookOpen size={12} /> : <Truck size={12} />}
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <span className={`text-[9px] font-black uppercase tracking-[0.2em] mb-1 block ${isDigital ? 'text-amber-500' : 'text-slate-500'}`}>
            {isDigital ? 'Digital Edition' : 'Physical Copy'}
          </span>
          <h3 className="text-lg font-black text-slate-900 dark:text-white leading-tight line-clamp-2 mb-2">
            {book.title}
          </h3>
          <p className="text-xs text-slate-500 line-clamp-2">{book.author || "Unknown Author"}</p>
        </div>
      </div>

      {/* Actions / Status Footer */}
      <div className="mt-auto pt-4 border-t border-slate-50 dark:border-slate-800">
        {isDigital ? (
           <div className="flex gap-2">
             <button 
                onClick={() => window.open(book.file_url || book.preview_url, '_blank')}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-primary dark:hover:bg-primary dark:hover:text-white transition-all active:scale-95"
              >
                <FileText size={14} /> Read
              </button>
              <button 
                onClick={() => window.open(book.file_url, '_blank')}
                className="p-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-xl hover:text-primary transition-colors"
              >
                <Download size={16} />
              </button>
           </div>
        ) : (
            <div className="flex items-center justify-between text-xs font-bold text-slate-500 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl">
                <span className="flex items-center gap-2"><Truck size={14}/> Status:</span>
                <span className="text-emerald-500 uppercase tracking-wider">{book.shipping_status || "Processing"}</span>
            </div>
        )}
      </div>
    </div>
  );
};

export default BookOwnedCard;