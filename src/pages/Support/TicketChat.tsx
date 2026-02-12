import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Loader2, Send, Paperclip, ArrowLeft, User, Shield } from 'lucide-react';
import { getTicketDetails, replyToTicket, Ticket } from '../../api/supportService';

const TicketChat = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [loading, setLoading] = useState(true);
  
  // Reply State
  const [replyMsg, setReplyMsg] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const fetchDetails = async () => {
    try {
      if(!id) return;
      const data = await getTicketDetails(id);
      setTicket(data);
    } catch (error) {
      console.error("Error fetching ticket", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetails();
  }, [id]);

  useEffect(() => {
    // Auto-scroll to bottom of chat
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [ticket?.messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if ((!replyMsg.trim() && !file) || !id) return;
    
    setSending(true);
    try {
      await replyToTicket(id, replyMsg, file);
      setReplyMsg('');
      setFile(null);
      fetchDetails(); // Refresh chat
    } catch (error) {
      alert("Failed to send message");
    } finally {
      setSending(false);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin text-primary" size={40} /></div>;
  if (!ticket) return <div>Ticket not found</div>;

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] bg-slate-50 dark:bg-slate-950">
      
      {/* HEADER */}
      <div className="bg-white dark:bg-slate-900 border-b dark:border-slate-800 p-4 flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
          <ArrowLeft size={20} className="dark:text-white" />
        </button>
        <div className="flex-1">
          <h1 className="font-bold text-slate-900 dark:text-white line-clamp-1">{ticket.subject}</h1>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">#{ticket.id}</span>
            <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ${ticket.status === 'OPEN' ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-200 text-slate-500'}`}>
              {ticket.status}
            </span>
          </div>
        </div>
      </div>

      {/* CHAT AREA */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {ticket.messages?.map((msg) => {
          const isStudent = msg.sender_role === 'STUDENT';
          return (
            <div key={msg.id} className={`flex gap-3 ${isStudent ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${isStudent ? 'bg-primary text-white' : 'bg-slate-200 text-slate-600'}`}>
                {isStudent ? <User size={14} /> : <Shield size={14} />}
              </div>
              <div className={`max-w-[80%] ${isStudent ? 'items-end' : 'items-start'} flex flex-col`}>
                <div className={`p-4 rounded-2xl text-sm ${
                  isStudent 
                    ? 'bg-primary text-white rounded-tr-none' 
                    : 'bg-white dark:bg-slate-900 border dark:border-slate-800 text-slate-700 dark:text-slate-300 rounded-tl-none shadow-sm'
                }`}>
                  <p>{msg.message}</p>
                  {msg.attachment && (
                    <a href={msg.attachment} target="_blank" rel="noreferrer" className="mt-3 flex items-center gap-2 p-2 bg-black/10 rounded-lg text-xs hover:bg-black/20 transition-colors">
                      <Paperclip size={12} /> Attachment
                    </a>
                  )}
                </div>
                <span className="text-[10px] text-slate-400 mt-1 px-1">
                   {new Date(msg.created_at).toLocaleString()}
                </span>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* INPUT AREA */}
      {ticket.status !== 'CLOSED' ? (
        <div className="p-4 bg-white dark:bg-slate-900 border-t dark:border-slate-800">
          <form onSubmit={handleSend} className="max-w-4xl mx-auto relative flex items-center gap-2">
            <label className={`p-3 rounded-full cursor-pointer transition-colors ${file ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400 hover:text-primary'}`}>
              <Paperclip size={20} />
              <input type="file" className="hidden" onChange={e => setFile(e.target.files?.[0] || null)} />
            </label>
            
            <input 
              type="text" 
              className="flex-1 bg-slate-100 dark:bg-slate-800 border-none outline-none rounded-xl px-4 py-3 dark:text-white"
              placeholder="Type your reply..."
              value={replyMsg}
              onChange={e => setReplyMsg(e.target.value)}
            />
            
            <button 
              type="submit" 
              disabled={sending || (!replyMsg && !file)}
              className="p-3 bg-primary text-white rounded-xl hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {sending ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
            </button>
          </form>
          {file && <p className="text-[10px] text-emerald-600 font-bold mt-2 ml-12">Attached: {file.name}</p>}
        </div>
      ) : (
        <div className="p-4 bg-slate-100 text-center text-slate-500 font-bold text-xs uppercase tracking-widest">
          This ticket is closed
        </div>
      )}
    </div>
  );
};

export default TicketChat;