import React, { useState, useEffect, useRef } from 'react';
import { getAdminTickets, getAdminTicketDetail, replyToAdminTicket, updateAdminTicketStatus } from '../api/adminService';
import { DataTable } from '../adminComponents/DataTable';
import { SupportTicket, TicketMessage } from '../utils/adminTypes';
import { AdminModal } from '../adminComponents/AdminModal';
import {
  Plus,
  Filter,
  Search,
  MessageSquare,
  CheckCircle2,
  Clock,
  AlertCircle,
  Send,
  User,
  ShieldCheck,
  Paperclip,
  Loader2
} from 'lucide-react';
import { useNotification } from '../components/NotificationContext';
export const SupportTickets = () => {
  const { showNotification } = useNotification();
  const [filter, setFilter] = useState<'All' | 'Open' | 'Resolved'>('All');
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [loading, setLoading] = useState(true);

  // Selected ticket for conversation
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [ticketDetail, setTicketDetail] = useState<SupportTicket | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);

  // Reply form state
  const [replyMessage, setReplyMessage] = useState('');
  const [replying, setReplying] = useState(false);
  const [attachment, setAttachment] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const fetchTickets = async () => {
    try {
      const data = await getAdminTickets();
      setTickets(data);
    } catch (error) {
      console.error("Failed to fetch tickets:", error);
      showNotification("Failed to fetch tickets", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const openTicketConversation = async (ticket: SupportTicket) => {
    setSelectedTicket(ticket);
    setIsModalOpen(true);
    setDetailLoading(true);
    try {
      const detail = await getAdminTicketDetail(ticket.id);
      setTicketDetail(detail);
      // Auto scroll to bottom
      setTimeout(() => {
        if (scrollRef.current) {
          scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
      }, 100);
    } catch (error) {
      console.error("Failed to fetch ticket details:", error);
      showNotification("Failed to load conversation", "error");
    } finally {
      setDetailLoading(false);
    }
  };

  const handleReplyStatusChange = async (newStatus: 'Open' | 'Resolved' | 'PENDING' | 'CLOSED') => {
    if (!selectedTicket) return;
    try {
      await updateAdminTicketStatus(selectedTicket.id, newStatus);
      const updatedDetail = await getAdminTicketDetail(selectedTicket.id);
      setTicketDetail(updatedDetail);
      fetchTickets(); // Refresh list
      showNotification(`Ticket status updated to ${newStatus}`, "success");
    } catch (error) {
      console.error("Failed to update ticket status:", error);
      showNotification("Failed to update status", "error");
    }
  };

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicket || (!replyMessage.trim() && !attachment)) return;

    setReplying(true);
    try {
      const formData = new FormData();
      formData.append('message', replyMessage);
      if (attachment) {
        formData.append('attachment', attachment);
      }

      await replyToAdminTicket(selectedTicket.id, formData);

      // Refresh conversation
      const updatedDetail = await getAdminTicketDetail(selectedTicket.id);
      setTicketDetail(updatedDetail);
      setReplyMessage('');
      setAttachment(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      showNotification("Reply sent", "success");

      // Scroll to bottom
      setTimeout(() => {
        if (scrollRef.current) {
          scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
      }, 100);
    } catch (error) {
      console.error("Failed to send reply:", error);
      showNotification("Failed to send reply", "error");
    } finally {
      setReplying(false);
    }
  };

  const filteredTickets = filter === 'All'
    ? tickets
    : tickets.filter(t => t.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Support Tickets</h1>
          <p className="text-slate-500 mt-1 text-sm">Manage and respond to student inquiries.</p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search tickets by ID or subject..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 transition-all"
          />
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="flex bg-slate-100 p-1 rounded-xl">
            {(['All', 'Open', 'Resolved'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${filter === status
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
                  }`}
              >
                {status}
              </button>
            ))}
          </div>
          <button className="p-2 bg-slate-50 text-slate-600 rounded-xl hover:bg-slate-100 transition-all border border-slate-200">
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden text-black">
        <DataTable
          columns={[
            { header: 'Ticket ID', accessor: 'id', className: 'font-mono text-xs' },
            {
              header: 'Subject',
              accessor: (item) => (
                <div className="flex flex-col">
                  <span className="font-semibold text-slate-900">{item.subject}</span>
                  <span className="text-xs text-slate-400 mt-0.5">{item.category_name || item.category}</span>
                </div>
              )
            },
            {
              header: 'Status',
              accessor: (item) => (
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${item.status === 'Open' ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'
                  }`}>
                  {item.status === 'Open' ? <Clock className="w-3 h-3" /> : <CheckCircle2 className="w-3 h-3" />}
                  {item.status}
                </span>
              )
            },
            {
              header: 'Priority',
              accessor: (item) => (
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${item.priority === 'High' ? 'bg-rose-50 text-rose-600' :
                  item.priority === 'Medium' ? 'bg-blue-50 text-blue-600' :
                    'bg-slate-50 text-slate-600'
                  }`}>
                  {item.priority}
                </span>
              )
            },
            { header: 'Created At', accessor: 'createdAt', className: 'text-xs' },
            {
              header: '',
              accessor: (item) => (
                <button
                  onClick={() => openTicketConversation(item as SupportTicket)}
                  className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                </button>
              ),
              className: 'text-right'
            }
          ]}
          data={loading ? [] : filteredTickets}
          onRowClick={(ticket) => openTicketConversation(ticket as SupportTicket)}
        />
      </div>

      {/* Conversation Modal */}
      <AdminModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={`Ticket: ${selectedTicket?.subject || ''}`}
        maxWidth="max-w-4xl"
      >
        {detailLoading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 className="w-10 h-10 text-blue-500 animate-spin" />
            <p className="text-slate-500 font-medium">Loading conversation...</p>
          </div>
        ) : (
          <div className="flex flex-col h-[600px] text-black">
            {/* Header Stats */}
            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl mb-4 border border-slate-100">
              <div className="flex-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Status</p>
                <select
                  value={ticketDetail?.status}
                  onChange={(e) => handleReplyStatusChange(e.target.value as any)}
                  className="bg-transparent border-none p-0 font-bold text-slate-900 focus:ring-0 text-sm cursor-pointer"
                >
                  <option value="OPEN">Open</option>
                  <option value="RESOLVED">Resolved</option>
                  <option value="PENDING">Pending</option>
                  <option value="CLOSED">Closed</option>
                </select>
              </div>
              <div className="w-px h-8 bg-slate-200" />
              <div className="flex-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Priority</p>
                <p className="font-bold text-slate-900 text-sm">{ticketDetail?.priority}</p>
              </div>
            </div>

            {/* Messages Area */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto space-y-6 px-2 mb-4 scroll-smooth"
            >
              {ticketDetail?.messages?.map((msg, index) => {
                const isStaff = msg.sender_role === 'STAFF';
                return (
                  <div
                    key={msg.id || index}
                    className={`flex gap-3 ${isStaff ? 'flex-row-reverse' : 'flex-row'}`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm ${isStaff ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
                      }`}>
                      {isStaff ? <ShieldCheck className="w-4 h-4" /> : <User className="w-4 h-4" />}
                    </div>
                    <div className={`flex flex-col max-w-[80%] ${isStaff ? 'items-end' : 'items-start'}`}>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                          {msg.sender_name}
                        </span>
                        <span className="text-[9px] text-slate-400 font-medium">
                          {new Date(msg.created_at).toLocaleString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <div className={`px-4 py-2.5 rounded-2xl text-sm font-medium shadow-sm leading-relaxed ${isStaff
                          ? 'bg-blue-600 text-white rounded-tr-none'
                          : 'bg-slate-100 text-slate-700 rounded-tl-none'
                        }`}>
                        {msg.message}
                        {msg.attachment && (
                          <a
                            href={msg.attachment}
                            target="_blank"
                            rel="noreferrer"
                            className={`flex items-center gap-2 mt-2 p-2 rounded-lg text-xs border ${isStaff ? 'bg-blue-700/50 border-blue-500' : 'bg-white border-slate-200'
                              }`}
                          >
                            <Paperclip className="w-3 h-3" />
                            Attachment
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Reply Box */}
            <form onSubmit={handleSendReply} className="mt-auto border-t border-slate-100 pt-4">
              <div className="relative bg-slate-50 rounded-2xl border border-slate-200 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all">
                <textarea
                  value={replyMessage}
                  onChange={(e) => setReplyMessage(e.target.value)}
                  placeholder="Type your reply here..."
                  rows={3}
                  className="w-full bg-transparent border-none resize-none px-4 py-3 text-sm focus:ring-0 placeholder:text-slate-400 font-medium"
                />
                <div className="flex items-center justify-between px-3 py-2 border-t border-slate-100 bg-white/50 rounded-b-2xl">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className={`p-2 rounded-lg hover:bg-slate-100 transition-all ${attachment ? 'text-blue-600 bg-blue-50' : 'text-slate-400'}`}
                    >
                      <Paperclip className="w-4 h-4" />
                    </button>
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={(e) => setAttachment(e.target.files?.[0] || null)}
                      className="hidden"
                    />
                    {attachment && (
                      <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full uppercase truncate max-w-[100px]">
                        {attachment.name}
                      </span>
                    )}
                  </div>
                  <button
                    type="submit"
                    disabled={replying || (!replyMessage.trim() && !attachment)}
                    className={`flex items-center gap-2 px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${replying || (!replyMessage.trim() && !attachment)
                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                        : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-500/20'
                      }`}
                  >
                    {replying ? <Loader2 className="w-3 h-3 animate-spin" /> : <Send className="w-3 h-3" />}
                    Send Reply
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}
      </AdminModal>
    </div>
  );
};
