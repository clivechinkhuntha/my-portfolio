

// src/lib/api.ts
import { Project, ContactMessage, ApiResponse } from '@/types';

// This will be used when backend is ready
export const apiService = {
  getProjects: async (): Promise<ApiResponse<Project[]>> => {
    // Will be implemented with actual backend
    return { success: false, message: 'Backend not connected' };
  },
  getFeaturedProjects: async (): Promise<ApiResponse<Project[]>> => {
    return { success: false, message: 'Backend not connected' };
  },
  sendContactMessage: async (message: ContactMessage): Promise<ApiResponse<null>> => {
    return { success: false, message: 'Backend not connected' };
  }
};

import { mockApi } from './mockApi';

// For development, use the mock API
export const api = mockApi;