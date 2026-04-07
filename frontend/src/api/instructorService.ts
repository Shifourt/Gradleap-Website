import api from './axios';
import { Batch, LiveSession, Enrollment } from '../utils/adminTypes';

export const instructorService = {
  getInstructors: async () => {
    const data = await api.get('/instructors/') as any;
    return data;
  },

  // --- Batch Management ---
  getAssignedBatches: async (): Promise<Batch[]> => 
    api.get('/instructor/batches/'),

  getBatchDetails: async (batchId: string): Promise<Batch & { live_sessions: LiveSession[] }> => 
    api.get(`/instructor/batches/${batchId}/`),

  // --- Session Management ---
  createBatchSession: async (batchId: string, data: any): Promise<LiveSession> => 
    api.post(`/instructor/batches/${batchId}/sessions/`, data),

  updateBatchSession: async (sessionId: string, data: any): Promise<LiveSession> => 
    api.put(`/instructor/sessions/${sessionId}/`, data),

  deleteBatchSession: async (sessionId: string): Promise<void> => 
    api.delete(`/instructor/sessions/${sessionId}/`),

  // --- Student Management ---
  getBatchStudents: async (batchId: string): Promise<Enrollment[]> => 
    api.get(`/instructor/batches/${batchId}/students/`),

  getStudents: async (batchId?: string): Promise<Enrollment[]> => 
    api.get('/instructor/students/', { params: batchId ? { batch_id: batchId } : {} })
};
