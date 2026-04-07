import React from 'react';
import { Trash2 } from 'lucide-react';
import { SmartImage } from '../SmartImage';

interface CheckoutOrderSummaryProps {
  groupedCart: any[];
  removeFromCart: (id: string | number) => void;
}

const CheckoutOrderSummary: React.FC<CheckoutOrderSummaryProps> = ({ groupedCart, removeFromCart }) => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-6 md:p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
      <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400 mb-6 flex items-center gap-2">
        Order Summary
      </h3>

      <div className="space-y-8">
        {groupedCart.map((group, groupIndex) => (
          <div key={group.id} className={`${groupIndex !== 0 ? 'pt-8 border-t border-slate-100 dark:border-slate-800' : ''}`}>
            <div className="flex items-center gap-2 mb-6">
              {group.icon}
              <h4 className="text-sm font-black text-slate-800 dark:text-slate-200 uppercase tracking-widest">
                {group.title}
              </h4>
              <div className="ml-2 bg-slate-100 dark:bg-slate-800 text-slate-500 text-[10px] font-bold px-2 py-0.5 rounded-full">
                {group.items.length}
              </div>
            </div>

            <div className="space-y-6">
              {group.items.map((item: any) => {
                const details = item.item_details || {};
                const displayTitle = item.item_type === 'BATCH' 
                  ? `${details.course_title || 'Live Course'} - ${details.batch_name || ''}`
                  : details.title || "Untitled Item";
                
                let displayPrice = details.final_price ?? details.discounted_price ?? details.price ?? '0.00';
                
                // If it's an installment plan, show the installment price in the summary item line
                const isPlanInstallment = sessionStorage.getItem('selected_payment_plan') === 'installment';
                if (isPlanInstallment && (item.item_type === 'BATCH' || item.item_type === 'COURSE')) {
                    if (details.allow_installments && details.installment_count > 1) {
                        const totalInstPrice = details.installment_total_price || displayPrice;
                        displayPrice = (parseFloat(totalInstPrice.toString()) / details.installment_count).toString();
                    }
                }

                // ✅ ADDED `course_thumbnail` here as well
                const displayThumbnail = details.thumbnail || details.course_thumbnail || details.cover_image || details.image;

                return (
                  <div key={`${item.item_type}-${item.id}`} className="flex gap-4 md:gap-6 bg-slate-50/50 dark:bg-slate-800/20 p-4 rounded-2xl border border-slate-100 dark:border-slate-800/50 transition-all hover:border-primary/20 hover:bg-white dark:hover:bg-slate-900">
                    {displayThumbnail ? (
                      <SmartImage 
                        src={displayThumbnail} 
                        alt={displayTitle} 
                        className="w-16 h-20 md:w-20 md:h-24 object-cover rounded-xl shadow-sm shrink-0" 
                      />
                    ) : (
                      <div className="w-16 h-20 md:w-20 md:h-24 rounded-xl shadow-sm shrink-0 bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-300">
                        {group.icon}
                      </div>
                    )}
                    
                    <div className="flex-1 flex flex-col justify-center">
                      <div className="flex justify-between items-start gap-4">
                        <h4 className="font-bold text-slate-900 dark:text-white leading-tight">
                          {displayTitle}
                        </h4>
                        <button 
                          onClick={() => removeFromCart(item.id)} 
                          className="text-slate-300 hover:text-red-500 transition-colors mt-1 p-1"
                          title="Remove from cart"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <div className="flex flex-col mt-3">
                        <p className="text-primary font-black">৳{parseFloat(displayPrice.toString()).toLocaleString()}</p>
                        {isPlanInstallment && details.allow_installments && details.installment_count > 1 && (
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">1st Installment</p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CheckoutOrderSummary;