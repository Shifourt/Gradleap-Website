import api from './axios';

// --- TYPES ---
export interface TicketCategory {
  id: number;
  name: string;
  slug: string;
}

export interface TicketMessage {
  id: number;
  sender_name: string;
  sender_role: 'STUDENT' | 'STAFF';
  message: string;
  attachment?: string | null;
  created_at: string;
}

export interface Ticket {
  id: number;
  student_name: string;
  category_name?: string; // For list view
  category?: TicketCategory; // For detail view
  subject: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  status: 'OPEN' | 'PENDING' | 'RESOLVED' | 'CLOSED';
  created_at: string;
  updated_at: string;
  messages?: TicketMessage[];
}

// --- API CALLS ---

// 1. Get Categories
export const getTicketCategories = async () => {
  const response = await api.get('/support/ticket-categories/');
  return response.data;
};

// 2. List My Tickets
export const getMyTickets = async (forceFresh = false) => {
  const url = forceFresh ? `/support/my-tickets/?_t=${Date.now()}` : '/support/my-tickets/';
  const response = await api.get(url);
  return response.data;
};

// 3. Create Ticket (Handles File Upload)
export const createTicket = async (data: {
  subject: string;
  category: number;
  priority: string;
  initial_message: string;
  attachment?: File | null;
}) => {
  const formData = new FormData();
  formData.append('subject', data.subject);
  formData.append('category', data.category.toString());
  formData.append('priority', data.priority);
  formData.append('initial_message', data.initial_message);
  
  if (data.attachment) {
    formData.append('attachment', data.attachment);
  }

  const response = await api.post('/support/my-tickets/', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

// 4. Get Details (Chat History)
export const getTicketDetails = async (id: number | string, forceFresh = false) => {
  const url = forceFresh ? `/support/my-tickets/${id}/?_t=${Date.now()}` : `/support/my-tickets/${id}/`;
  const response = await api.get(url);
  return response.data;
};

// 5. Reply to Ticket
export const replyToTicket = async (id: number | string, message: string, attachment?: File | null) => {
  const formData = new FormData();
  formData.append('message', message);
  
  if (attachment) {
    formData.append('attachment', attachment);
  }

  const response = await api.post(`/support/my-tickets/${id}/reply/`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};