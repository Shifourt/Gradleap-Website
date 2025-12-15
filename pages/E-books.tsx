import React from 'react';
import { Search, Filter } from 'lucide-react';
import EbookCard from '../components/EbookCard';
import { MOCK_EBOOKS } from '../utils/constants';


const Ebooks: React.FC = () => {
return (
<div className="min-h-screen bg-gray-50 pt-12 pb-24">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">


{/* Header */}
<div className="mb-12">
<h1 className="text-4xl font-bold text-gray-900 mb-4">Explore E-Books</h1>
<p className="text-gray-500 max-w-2xl mb-8">
High-quality digital books designed to deepen your understanding and support self-paced learning.
</p>


{/* Search & Filter */}
<div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex flex-col md:flex-row gap-4 justify-between items-center">
<div className="relative w-full md:w-96">
<Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
<input
type="text"
placeholder="Search e-books..."
className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
/>
</div>


<div className="flex gap-4 w-full md:w-auto">
<button className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 font-medium">
<Filter className="w-4 h-4" /> Filters
</button>
<select className="px-4 py-2.5 border border-gray-200 rounded-lg text-gray-600 bg-transparent">
<option>Sort by: Popular</option>
<option>Newest</option>
<option>Price: Low to High</option>
</select>
</div>
</div>
</div>


{/* Ebook Grid */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
{MOCK_EBOOKS.map((ebook) => (
<EbookCard key={ebook.id} {...ebook} />
))}
</div>


<div className="mt-16 text-center">
<button className="px-8 py-3 border border-gray-200 bg-white text-gray-600 font-medium rounded-lg hover:border-primary hover:text-primary">
Load More E-Books
</button>
</div>
</div>
</div>
);
};


export default Ebooks;