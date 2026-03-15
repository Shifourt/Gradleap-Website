import React, { useState, useEffect } from 'react';
import { getAdminTickets } from '../api/adminService';
import { DataTable } from '../adminComponents/DataTable';
import { SupportTicket } from '../utils/adminTypes';
import {
  Plus,
  Filter,
  Search,
  MessageSquare,
  CheckCircle2,
  Clock,
  AlertCircle
} from 'lucide-react';

const mockTickets: SupportTicket[] = [
  { id: 'TKT-1001', subject: 'Cannot access course content', category: 'Technical', status: 'Open', priority: 'High', createdAt: '2024-03-08 10:30 AM' },
  { id: 'TKT-1002', subject: 'Refund request for Book #452', category: 'Billing', status: 'Resolved', priority: 'Medium', createdAt: '2024-03-07 02:15 PM' },
  { id: 'TKT-1003', subject: 'Course certificate not generated', category: 'Course', status: 'Open', priority: 'Low', createdAt: '2024-03-07 11:00 AM' },
  { id: 'TKT-1004', subject: 'Login issue with mobile app', category: 'Technical', status: 'Open', priority: 'High', createdAt: '2024-03-06 09:45 AM' },
  { id: 'TKT-1005', subject: 'Inquiry about bulk enrollment', category: 'Sales', status: 'Resolved', priority: 'Medium', createdAt: '2024-03-05 04:30 PM' },
];

export const SupportTickets = () => {
  const [filter, setFilter] = useState<'All' | 'Open' | 'Resolved'>('All');
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const data = await getAdminTickets();
        setTickets(data);
      } catch (error) {
        console.error("Failed to fetch tickets:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTickets();
  }, []);

  const currentTickets = tickets;

  const filteredTickets = filter === 'All'
    ? currentTickets
    : currentTickets.filter(t => t.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Support Tickets</h1>
          <p className="text-slate-500 mt-1 text-sm">Manage and respond to student inquiries.</p>
        </div>
        <button className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-900/20">
          <Plus className="w-4 h-4" />
          New Ticket
        </button>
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

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <DataTable
          columns={[
            { header: 'Ticket ID', accessor: 'id', className: 'font-mono text-xs' },
            {
              header: 'Subject',
              accessor: (item) => (
                <div className="flex flex-col">
                  <span className="font-semibold text-slate-900">{item.subject}</span>
                  <span className="text-xs text-slate-400 mt-0.5">{item.category}</span>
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
              accessor: () => (
                <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                  <MessageSquare className="w-4 h-4" />
                </button>
              ),
              className: 'text-right'
            }
          ]}
          data={loading ? [] : filteredTickets}
          onRowClick={(ticket) => console.log('View ticket:', ticket.id)}
        />
      </div>
    </div>
  );
};
