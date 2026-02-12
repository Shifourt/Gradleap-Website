import { useState } from "react";
import { useAuth } from "../../context/AuthContext"; 
import { useEnrolledCourses } from "../../hooks/useEnrolledCourses";
import BookOwnedCard from "@/src/components/dashboard/BookOwnedCard";
import { Loader2, Book, Monitor, Box } from "lucide-react";

const MyLibrary = () => {
  const { user } = useAuth();
  // Ensure we are getting the right data from your hook
  const { loading, enrolledEbooks } = useEnrolledCourses(user);
  
  // State for filter: 'all', 'digital', 'physical'
  const [filter, setFilter] = useState<"all" | "digital" | "physical">("all");

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <Loader2 className="animate-spin text-primary" size={40} />
      </div>
    );
  }

  // 🚀 FIXED FILTER LOGIC
  const filteredBooks = enrolledEbooks.filter((enrollment: any) => {
      if (filter === 'all') return true;

      // 1. Dig into the nested object correctly (just like in the Card)
      const bookDetails = enrollment.book || enrollment;

      // 2. Determine if this specific book is Digital
      const isDigital = 
          bookDetails.product_type === 'DIGITAL' || 
          bookDetails.is_digital === true || 
          bookDetails.type === 'EBOOK';

      // 3. Match against the selected filter
      if (filter === 'digital') return isDigital;
      if (filter === 'physical') return !isDigital; // If not digital, it's physical

      return true;
  });

  return (
    <div className="space-y-8">
       {/* Header Section */}
       <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-100 dark:border-slate-800 pb-6">
        <div>
           <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white mb-2">
             My Library
           </h1>
           <p className="text-slate-500 font-medium">
             Your collection of <span className="text-primary font-bold">{enrolledEbooks.length}</span> books and resources.
           </p>
        </div>
        
        {/* Filter Buttons */}
        <div className="bg-slate-100 dark:bg-slate-900/50 p-1.5 rounded-xl inline-flex self-start md:self-auto">
            {[
              { id: 'all', label: 'All Books', icon: Book },
              { id: 'digital', label: 'E-Books', icon: Monitor },
              { id: 'physical', label: 'Hardcover', icon: Box },
            ].map((type) => (
                <button
                    key={type.id}
                    onClick={() => setFilter(type.id as any)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-[11px] font-black uppercase tracking-wider transition-all duration-300 ${
                        filter === type.id 
                        ? 'bg-white dark:bg-slate-800 text-primary shadow-md scale-100' 
                        : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-slate-800/50'
                    }`}
                >
                    <type.icon size={14} />
                    <span className="hidden sm:inline">{type.label}</span>
                </button>
            ))}
        </div>
      </div>

      {/* Grid Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        {filteredBooks.length > 0 ? (
            filteredBooks.map((book: any) => (
                <BookOwnedCard key={book.id} book={book} />
            ))
        ) : (
            // Empty State
            <div className="col-span-full flex flex-col items-center justify-center py-20 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl bg-slate-50/50 dark:bg-slate-900/20">
                <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-full mb-4">
                  <Book size={32} className="text-slate-300" />
                </div>
                <p className="text-slate-900 dark:text-white font-bold text-lg">No books found</p>
                <p className="text-slate-500 text-sm">
                  You don't have any {filter === 'all' ? '' : filter} books in your library yet.
                </p>
                <button 
                  onClick={() => setFilter('all')}
                  className="mt-4 text-primary text-xs font-bold uppercase tracking-widest hover:underline"
                >
                  Clear Filters
                </button>
            </div>
        )}
      </div>
    </div>
  );
};

export default MyLibrary;