import React, { useState, useEffect } from 'react';
import { Plus, MessageSquare, Loader2, Paperclip } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getMyTickets, getTicketCategories, createTicket, Ticket, TicketCategory } from '../../api/supportService';
import { formatDate } from '../../utils/format';

// 🛡️ SAFE EXTRACTOR: Handles both Array and Paginated Object responses
const safeExtract = (data: any) => {
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.results)) return data.results; // Django Default Pagination
  if (data && Array.isArray(data.data)) return data.data;       // Common Wrapper
  return [];
};

const SupportDashboard = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [categories, setCategories] = useState<TicketCategory[]>([]);
  const [newTicket, setNewTicket] = useState({
    subject: '',
    category: '',
    priority: 'MEDIUM',
    message: '',
    file: null as File | null
  });
  const [creating, setCreating] = useState(false);

  const fetchData = async (force = false) => {
    setLoading(force ? false : true); // Don't show full loader if just refreshing after submit
    try {
      const [ticketData, catData] = await Promise.all([
        getMyTickets(force), 
        getTicketCategories()
      ]);

      // 🚀 THE FIX: Use safeExtract here
      console.log("🎟️ Raw Ticket Data:", ticketData); // Check console to see structure
      setTickets(safeExtract(ticketData));

      setCategories(safeExtract(catData)); // Also safe-extract categories just in case
    } catch (error) {
      console.error("Failed to load support data", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    try {
      await createTicket({
        subject: newTicket.subject,
        category: Number(newTicket.category),
        priority: newTicket.priority,
        initial_message: newTicket.message,
        attachment: newTicket.file
      });
      setIsModalOpen(false);
      fetchData(true); // Force fresh data bypasses cache after creation
      setNewTicket({ subject: '', category: '', priority: 'MEDIUM', message: '', file: null });
    } catch (error) {
      alert("Failed to create ticket.");
    } finally {
      setCreating(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'OPEN': return 'bg-emerald-100 text-emerald-600';
      case 'CLOSED': return 'bg-slate-100 text-slate-500';
      case 'PENDING': return 'bg-amber-100 text-amber-600';
      default: return 'bg-blue-100 text-blue-600';
    }
  };

  return (
    <>

      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-black dark:text-white tracking-tight">Support Desk</h1>
          <p className="text-slate-500 font-medium">Get help with your courses or billing.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
        >
          <Plus size={16} /> Open New Ticket
        </button>
      </div>

      {/* TICKET LIST */}
      {loading ? (
        <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" size={40} /></div>
      ) : tickets.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl">
          <MessageSquare className="mx-auto h-12 w-12 text-slate-300 mb-4" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">No Tickets Yet</h3>
          <p className="text-slate-500">Need help? Create your first support ticket.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {tickets.map((ticket) => (
            <Link
              to={`/dashboard/support/${ticket.id}`}
              key={ticket.id}
              className="group block bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 hover:shadow-md transition-all hover:border-primary/30"
            >
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-widest ${getStatusColor(ticket.status)}`}>
                      {ticket.status}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">{ticket.category_name || "Support"}</span>
                    <span className="text-[10px] text-slate-400">• {formatDate(ticket.created_at)}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white group-hover:text-primary transition-colors">
                    {ticket.subject}
                  </h3>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800 p-2 rounded-lg text-slate-400">
                  <MessageSquare size={20} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* CREATE MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden">
            <div className="p-6 border-b dark:border-slate-800">
              <h2 className="text-xl font-black dark:text-white">New Support Ticket</h2>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="text-xs font-bold uppercase text-slate-500 mb-1 block">Subject</label>
                <input
                  required
                  type="text"
                  className="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border-none outline-none focus:ring-2 focus:ring-primary dark:text-white"
                  placeholder="e.g. Cannot access Python Course"
                  value={newTicket.subject}
                  onChange={e => setNewTicket({ ...newTicket, subject: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold uppercase text-slate-500 mb-1 block">Category</label>
                  <select
                    required
                    className="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border-none outline-none focus:ring-2 focus:ring-primary dark:text-white"
                    value={newTicket.category}
                    onChange={e => setNewTicket({ ...newTicket, category: e.target.value })}
                  >
                    <option value="">Select...</option>
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold uppercase text-slate-50 mb-1 block">Priority</label>
                  <select
                    className="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border-none outline-none focus:ring-2 focus:ring-primary dark:text-white"
                    value={newTicket.priority}
                    onChange={e => setNewTicket({ ...newTicket, priority: e.target.value })}
                  >
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                    <option value="URGENT">Urgent</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase text-slate-500 mb-1 block">Message</label>
                <textarea
                  required
                  rows={4}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border-none outline-none focus:ring-2 focus:ring-primary dark:text-white resize-none"
                  placeholder="Describe your issue in detail..."
                  value={newTicket.message}
                  onChange={e => setNewTicket({ ...newTicket, message: e.target.value })}
                />
              </div>

              <div>
                <label className="flex items-center gap-2 cursor-pointer w-fit px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-500 hover:text-primary transition-colors text-xs font-bold uppercase tracking-wide">
                  <Paperclip size={14} />
                  {newTicket.file ? "File Attached" : "Attach Screenshot"}
                  <input type="file" className="hidden" onChange={e => setNewTicket({ ...newTicket, file: e.target.files?.[0] || null })} />
                </label>
              </div>

              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3 rounded-xl font-bold text-xs uppercase bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200">Cancel</button>
                <button disabled={creating} type="submit" className="flex-1 py-3 rounded-xl font-bold text-xs uppercase bg-primary text-white hover:bg-primary/90 flex justify-center">
                  {creating ? <Loader2 className="animate-spin" /> : "Submit Ticket"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default SupportDashboard;