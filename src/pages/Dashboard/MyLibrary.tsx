import { useState } from "react";
import { useAuth } from "@/src/context/AuthContext";
import { useEnrolledCourses } from "@/src/hooks/useEnrolledCourses";
import BookOwnedCard from "@/src/components/dashboard/BookOwnedCard"; // Unified Card
import { Loader2 } from "lucide-react";

const MyLibrary = () => {
  const { user } = useAuth();
  const { loading, enrolledEbooks } = useEnrolledCourses(user);
  const [filter, setFilter] = useState<"all" | "digital" | "physical">("all");

  if (loading) return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" size={32} /></div>;

  // Filter Logic (Assuming your ebook object has a 'type' or 'format' field, otherwise this just passes all through)
  const filteredBooks = enrolledEbooks.filter((book: any) => {
      if (filter === 'all') return true;
      // Replace 'format' with your actual backend field for physical/digital
      return book.format?.toLowerCase() === filter; 
  });

  return (
    <div>
       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
           <h1 className="text-3xl font-black tracking-tight dark:text-white">My Library</h1>
           <p className="text-slate-500 font-medium">Your collection of books and resources.</p>
        </div>
        
        <div className="bg-slate-100 dark:bg-slate-900 p-1 rounded-xl inline-flex self-start">
            {['all', 'digital', 'physical'].map((type) => (
                <button
                    key={type}
                    onClick={() => setFilter(type as any)}
                    className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-wider transition-all ${
                        filter === type 
                        ? 'bg-white dark:bg-slate-800 text-primary shadow-sm' 
                        : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                    }`}
                >
                    {type}
                </button>
            ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-500">
        {filteredBooks.length > 0 ? (
            filteredBooks.map((book: any) => (
                <BookOwnedCard key={book.id} book={book} />
            ))
        ) : (
            <div className="col-span-full py-20 text-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl">
                <p className="text-slate-400 font-bold">No books found in this category.</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default MyLibrary;