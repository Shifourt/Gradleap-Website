import React, { useEffect, useState } from "react";
import api from "@/src/api/axios";
import { Loader2, CreditCard, Calendar, CheckCircle2, AlertCircle, ExternalLink } from "lucide-react";
import { formatDate } from "@/src/utils/format";
import { useNotification } from "@/src/components/NotificationContext";

interface Installment {
  id: number;
  amount: string;
  due_date: string;
  status: 'PENDING' | 'PAID';
  paid_at: string | null;
}

interface Plan {
  enrollment_id: number;
  course_title: string;
  course_thumbnail: string;
  total_amount: string;
  paid_amount: string;
  remaining_amount: string;
  installments: Installment[];
  is_access_locked: boolean;
}

const Installments = () => {
  const [loading, setLoading] = useState(true);
  const [plans, setPlans] = useState<Plan[]>([]);
  const { showNotification } = useNotification();

  useEffect(() => {
    fetchInstallments();
  }, []);

  const fetchInstallments = async () => {
    try {
      const res = await api.get('/order/installments/my-plans/') as any;
      setPlans(Array.isArray(res) ? res : (res?.results || []));
    } catch (error) {
      console.error("Failed to fetch installments", error);
      setPlans([]);
    } finally {
      setLoading(false);
    }
  };

  const handlePay = async (installmentId: number) => {
    try {
      showNotification("Initializing payment...", "info");
      const res = await api.post(`/order/installments/${installmentId}/pay/`) as any;
      if (res.payment_info?.GatewayPageURL) {
        window.location.href = res.payment_info.GatewayPageURL;
      } else {
        showNotification("Payment gateway not reachable.", "error");
      }
    } catch (error: any) {
      showNotification(error.response?.data?.detail || "Payment failed", "error");
    }
  };

  if (loading) return (
    <div className="flex justify-center py-20">
      <Loader2 className="animate-spin text-primary" size={32} />
    </div>
  );

  return (
    <div className="pb-20">
      <div className="mb-8">
        <h1 className="text-3xl font-black tracking-tight dark:text-white uppercase italic">My <span className="text-primary">Installments</span></h1>
        <p className="text-slate-500 font-medium">Manage your payment schedules and upcoming dues.</p>
      </div>

      {plans.length === 0 ? (
        <div className="py-20 text-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-[2.5rem] bg-white dark:bg-slate-900/50">
          <CreditCard className="mx-auto text-slate-300 dark:text-slate-700 mb-4" size={48} />
          <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">No active installment plans found.</p>
        </div>
      ) : (
        <div className="space-y-8">
          {plans.map((plan) => (
            <div key={plan.enrollment_id} className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-xl overflow-hidden">
              {/* Plan Header */}
              <div className="p-6 lg:p-8 border-b border-slate-50 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 border-2 border-primary/20">
                    <img src={plan.course_thumbnail} alt={plan.course_title} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-900 dark:text-white uppercase tracking-tight leading-tight">{plan.course_title}</h3>
                    {plan.is_access_locked && (
                       <div className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase text-rose-500 bg-rose-500/10 px-2 py-0.5 rounded-full mt-2 ring-1 ring-rose-500/20">
                         <AlertCircle size={10} /> Access Locked
                       </div>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 md:gap-8 bg-slate-50 dark:bg-slate-950/50 p-4 rounded-2xl">
                  <div className="text-center md:text-left">
                    <p className="text-[9px] font-black uppercase text-slate-400 tracking-wider mb-1">Total</p>
                    <p className="font-black text-slate-900 dark:text-white text-sm">৳{Number(plan.total_amount).toLocaleString()}</p>
                  </div>
                  <div className="text-center md:text-left">
                    <p className="text-[9px] font-black uppercase text-slate-400 tracking-wider mb-1 text-emerald-500">Paid</p>
                    <p className="font-black text-emerald-500 text-sm">৳{Number(plan.paid_amount).toLocaleString()}</p>
                  </div>
                  <div className="text-center md:text-left">
                    <p className="text-[9px] font-black uppercase text-slate-400 tracking-wider mb-1 text-primary">Due</p>
                    <p className="font-black text-primary text-sm">৳{Number(plan.remaining_amount).toLocaleString()}</p>
                  </div>
                </div>
              </div>

              {/* Installments Table/List */}
              <div className="p-6 lg:p-8">
                <div className="space-y-3">
                  {plan.installments.map((inst, idx) => (
                    <div key={inst.id} className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${
                      inst.status === 'PAID' 
                        ? 'bg-emerald-50/30 dark:bg-emerald-500/5 border-emerald-100 dark:border-emerald-500/10' 
                        : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800'
                    }`}>
                      <div className="flex items-center gap-4">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-black ${
                          inst.status === 'PAID' ? 'bg-emerald-500 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                        }`}>
                          {idx + 1}
                        </div>
                        <div>
                          <p className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">
                            Installment #{idx + 1}
                          </p>
                          <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 mt-0.5">
                            <Calendar size={12} /> 
                            {inst.status === 'PAID' 
                              ? `Paid on ${formatDate(inst.paid_at!)}`
                              : `Due by ${formatDate(inst.due_date)}`
                            }
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-6">
                        <span className="text-sm font-black text-slate-900 dark:text-white">৳{Number(inst.amount).toLocaleString()}</span>
                        
                        {inst.status === 'PAID' ? (
                          <div className="flex items-center gap-1.5 text-emerald-500 font-black text-[10px] uppercase tracking-widest min-w-[80px] justify-end">
                            <CheckCircle2 size={16} /> Paid
                          </div>
                        ) : (
                          <button 
                            onClick={() => handlePay(inst.id)}
                            className="bg-primary text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/20 hover:bg-slate-900 hover:shadow-none transition-all flex items-center gap-1"
                          >
                            Pay Now <ExternalLink size={12} />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Installments;
