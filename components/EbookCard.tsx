import { Star } from 'lucide-react';


const EbookCard = ({ title, author, price, rating, image, pages, format }) => {
return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition">
        <img src={image} alt={title} className="h-64 w-full object-cover" />
        <div className="p-5">
        <h3 className="font-semibold text-lg text-gray-900 mb-1 line-clamp-2">{title}</h3>
        <p className="text-sm text-gray-500 mb-3">by {author}</p>


        <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span>{rating}</span>
            <span>•</span>
            <span>{pages} pages</span>
        </div>


        <div className="flex items-center justify-between">
            <div>
                <p className="text-primary font-bold text-lg">${price}</p>
                <p className="text-xs text-gray-400">{format}</p>
                </div>
                    <button className="px-4 py-2 text-sm rounded-lg bg-primary text-white hover:bg-primary/90">
                    View Details
                    </button>
                </div>
            </div>
        </div>
    );
};


export default EbookCard;