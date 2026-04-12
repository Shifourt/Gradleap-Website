import React, { useState } from 'react';
import { CreditCard, MapPin, Phone, Building2, Mailbox, Globe, Ticket, X } from 'lucide-react';

interface CheckoutFormData {
  userPhone: string;
  address: string;
  city: string;
  postcode: string;
  country: string;
  selectedGateway: 'paystation';
  email: string;
  name: string;
}

interface CheckoutFormProps {
  pricing: { total: number; subtotal: number; fee: number; discount?: number; isInstallment?: boolean };
  isProcessing: boolean;
  requiresShipping: boolean;
  isAuthenticated: boolean;
  initialName?: string;
  initialEmail?: string;
  promoData?: { code: string; discountAmount: number } | null;
  onApplyPromo?: (code: string) => void;
  onRemovePromo?: () => void;
  onSubmit: (data: CheckoutFormData) => void;
}

const CheckoutForm: React.FC<CheckoutFormProps> = ({ pricing, isProcessing, requiresShipping, isAuthenticated, initialName, initialEmail, promoData, onApplyPromo, onRemovePromo, onSubmit }) => {
  const [userPhone, setUserPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postcode, setPostcode] = useState("");
  const [country, setCountry] = useState("Bangladesh");
  const [email, setEmail] = useState(initialEmail || "");
  const [name, setName] = useState(initialName || "");
  const [promoInput, setPromoInput] = useState("");
  const [paymentPlan, setPaymentPlan] = useState<'full' | 'installment'>(pricing.isInstallment ? 'installment' : 'full');
  
  // ✅ Hardcoded to paystation to simplify the logic
  const [selectedGateway] = useState<'paystation'>('paystation');

  const handleSubmit = () => {
    onSubmit({ userPhone, address, city, postcode, country, selectedGateway, email, name });
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border-2 border-primary/20 shadow-2xl">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-2 text-slate-800 dark:text-slate-200 font-black tracking-tight text-xl">
          <CreditCard className="text-primary" /> Checkout
        </div>
        <div className="text-right">
          <p className="text-[10px] font-black uppercase text-slate-400 leading-none mb-1">
             {pricing.isInstallment ? 'Due Today' : 'Total Amount'}
          </p>
          <div className="relative z-[999] flex items-baseline gap-1">
            <span className="text-xl font-black select-none pointer-events-none" style={{ color: '#019E71' }}>৳</span>
            <p 
              id="total-price-final" 
              className="text-2xl font-black" 
              style={{ color: '#019E71' }}
              data-total-value={pricing.total}
            >
              {parseFloat(pricing.total.toString()).toLocaleString()}
            </p>
          </div>
          {pricing.isInstallment && (
            <p className="text-[10px] font-bold text-primary uppercase mt-1">Installment Plan Active</p>
          )}
        </div>
      </div>

      <div className="space-y-4">
        {/* Contact info (Only for Guests) */}
        {!isAuthenticated && (
          <div className="space-y-4">
            <div className="group">
              <label className="text-[10px] font-black uppercase text-slate-400 ml-2 mb-2 flex items-center gap-2">
                Full Name
              </label>
              <input
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl py-3 px-5 outline-none focus:border-primary text-slate-900 dark:text-white font-bold transition-all"
              />
            </div>

            <div className="group">
              <label className="text-[10px] font-black uppercase text-slate-400 ml-2 mb-2 flex items-center gap-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="john@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl py-3 px-5 outline-none focus:border-primary text-slate-900 dark:text-white font-bold transition-all"
              />
            </div>
          </div>
        )}

        <div className="group">
          <label className="text-[10px] font-black uppercase text-slate-400 ml-2 mb-2 flex items-center gap-2">
            <Phone size={12}/> Phone Number
          </label>
          <input
            type="text"
            placeholder="017XXXXXXXX"
            value={userPhone}
            onChange={(e) => setUserPhone(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl py-3 px-5 outline-none focus:border-primary text-slate-900 dark:text-white font-bold transition-all"
          />
        </div>

        {requiresShipping && (
          <>
            <div className="group">
              <label className="text-[10px] font-black uppercase text-slate-400 ml-2 mb-2 flex items-center gap-2">
                <MapPin size={12}/> Street Address
              </label>
              <input
                type="text"
                placeholder="House, Road, Area"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl py-3 px-5 outline-none focus:border-primary text-slate-900 dark:text-white font-bold transition-all"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="group">
                <label className="text-[10px] font-black uppercase text-slate-400 ml-2 mb-2 flex items-center gap-2">
                  <Building2 size={12}/> City
                </label>
                <input
                  type="text"
                  placeholder="City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl py-3 px-5 outline-none focus:border-primary text-slate-900 dark:text-white font-bold transition-all"
                />
              </div>

              <div className="group">
                <label className="text-[10px] font-black uppercase text-slate-400 ml-2 mb-2 flex items-center gap-2">
                  <Mailbox size={12}/> Postcode
                </label>
                <input
                  type="text"
                  placeholder="Postcode"
                  value={postcode}
                  onChange={(e) => setPostcode(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl py-3 px-5 outline-none focus:border-primary text-slate-900 dark:text-white font-bold transition-all"
                />
              </div>
            </div>

            <div className="group">
              <label className="text-[10px] font-black uppercase text-slate-400 ml-2 mb-2 flex items-center gap-2">
                <Globe size={12}/> Country
              </label>
              <input
                type="text"
                placeholder="Country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl py-3 px-5 outline-none focus:border-primary text-slate-900 dark:text-white font-bold transition-all"
              />
            </div>
          </>
        )}

        {/* Promo Code Section */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
          <label className="text-[10px] font-black uppercase text-slate-400 ml-2 mb-2 flex items-center gap-2">
            <Ticket size={12}/> Promo Code
          </label>
          {promoData ? (
            <div className="flex items-center justify-between bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-2xl py-3 px-5">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-sm uppercase">
                <Ticket size={16} /> {promoData.code}
              </div>
              <button 
                onClick={onRemovePromo}
                className="p-1 hover:bg-emerald-100 dark:hover:bg-emerald-800 rounded-full text-emerald-600 transition-colors"
                title="Remove Code"
              >
                <X size={14} />
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Enter promo code"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                className="flex-1 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl py-3 px-5 outline-none focus:border-primary text-slate-900 dark:text-white font-bold transition-all uppercase placeholder:normal-case"
              />
              <button
                type="button"
                onClick={() => onApplyPromo && promoInput && onApplyPromo(promoInput)}
                disabled={!promoInput || isProcessing}
                className="px-6 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black rounded-2xl text-xs uppercase tracking-wider hover:bg-primary transition-colors disabled:opacity-50"
              >
                Apply
              </button>
            </div>
          )}
        </div>

        {/* ✅ Payment Method Radio Buttons Removed - Now defaulting to Paystation */}
        
        <div className="pt-4 mt-6">
          <button
            disabled={isProcessing}
            onClick={handleSubmit}
            className="w-full bg-primary text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:bg-slate-900 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {isProcessing ? "Redirecting..." : "Proceed to Payment"} 
            <CreditCard size={18} />
            {/* 🎯 Meta Beacon: Hidden from eyes, visible to robots */}
            <span className="sr-only">
               ৳{parseFloat(pricing.total.toString()).toLocaleString()}
            </span>
          </button>
          <p className="text-[9px] text-center text-slate-400 mt-4 uppercase font-bold">Secure SSL Encrypted Transaction</p>
        </div>
      </div>
    </div>
  );
};

export default CheckoutForm;