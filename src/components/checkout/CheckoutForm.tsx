import React, { useState } from 'react';
import { CreditCard, MapPin, Phone, Building2, Mailbox, Globe } from 'lucide-react';

interface CheckoutFormData {
  userPhone: string;
  address: string;
  city: string;
  postcode: string;
  country: string;
  selectedGateway: 'paystation' | 'sslcommerz';
}

interface CheckoutFormProps {
  pricing: { total: number; subtotal: number; fee: number };
  isProcessing: boolean;
  onSubmit: (data: CheckoutFormData) => void;
}

const CheckoutForm: React.FC<CheckoutFormProps> = ({ pricing, isProcessing, onSubmit }) => {
  const [userPhone, setUserPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postcode, setPostcode] = useState("");
  const [country, setCountry] = useState("Bangladesh");
  const [selectedGateway, setSelectedGateway] = useState<'paystation' | 'sslcommerz'>('paystation');

  const handleSubmit = () => {
    onSubmit({ userPhone, address, city, postcode, country, selectedGateway });
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border-2 border-primary/20 shadow-2xl">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-2 text-slate-800 dark:text-slate-200 font-black tracking-tight text-xl">
          <CreditCard className="text-primary" /> Checkout
        </div>
        <div className="text-right">
          <span className="text-2xl font-black text-primary">৳{pricing.total.toFixed(2)}</span>
        </div>
      </div>

      <div className="space-y-4">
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
        
        {/* Payment Gateway Selection */}
        <div className="mt-8 mb-6">
          <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-widest mb-4">
            Select Payment Method
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {['paystation', 'sslcommerz'].map((gateway) => (
              <label 
                key={gateway}
                className={`relative flex items-center p-4 cursor-pointer rounded-2xl border-2 transition-all duration-200
                  ${selectedGateway === gateway ? 'border-primary bg-primary/5' : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-primary/30'}
                `}
              >
                <input 
                  type="radio" 
                  name="payment_gateway" 
                  value={gateway} 
                  checked={selectedGateway === gateway} 
                  onChange={(e) => setSelectedGateway(e.target.value as 'paystation' | 'sslcommerz')}
                  className="sr-only" 
                />
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3
                  ${selectedGateway === gateway ? 'border-primary' : 'border-slate-300 dark:border-slate-600'}`}
                >
                  {selectedGateway === gateway && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                </div>
                <span className="font-bold text-slate-900 dark:text-white capitalize">{gateway}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="pt-4">
          <button
            disabled={isProcessing}
            onClick={handleSubmit}
            className="w-full bg-primary text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:bg-slate-900 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {isProcessing ? "Redirecting..." : `Proceed to ${selectedGateway === 'sslcommerz' ? 'SSLCommerz' : 'Paystation'}`} 
            <CreditCard size={18} />
          </button>
          <p className="text-[9px] text-center text-slate-400 mt-4 uppercase font-bold">Secure SSL Encrypted Transaction</p>
        </div>
      </div>
    </div>
  );
};

export default CheckoutForm;