
// src/lib/mockApi.ts
import { Project, ContactMessage, ApiResponse } from '@/types';

const mockProjects: Project[] = [
  {
    _id: '1',
    title: 'E-Commerce Store',
    description: 'Full-featured online store with shopping cart and payment integration',
    content: 'Built with Next.js, Stripe, and MongoDB. Features user authentication, product reviews, and admin dashboard.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Stripe', 'MongoDB'],
    liveUrl: 'https://demo-store.vercel.app',
    githubUrl: 'https://github.com/yourusername/ecommerce-store',
    featured: true,
    imageUrl: '/images/project-1.jpg',
    status: 'published',
    slug: 'ecommerce-store',
    createdAt: '2024-01-15T00:00:00.000Z',
  },
  {
    _id: '2',
    title: 'Task Management App',
    description: 'Kanban-style task manager with drag and drop functionality',
    content: 'A productivity app with real-time updates, team collaboration, and progress tracking.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io'],
    liveUrl: 'https://taskapp.demo.com',
    githubUrl: 'https://github.com/yourusername/task-manager',
    featured: true,
    imageUrl: '/images/project-2.jpg',
    status: 'published',
    slug: 'task-management-app',
    createdAt: '2024-01-10T00:00:00.000Z',
  },
  {
    _id: '3',
    title: 'Weather Dashboard',
    description: 'Real-time weather application with forecasts and maps',
    content: 'Displays current weather, 7-day forecasts, and interactive weather maps.',
    technologies: ['Vue.js', 'JavaScript', 'Chart.js', 'OpenWeather API'],
    liveUrl: 'https://weather-dash.demo.com',
    githubUrl: 'https://github.com/yourusername/weather-app',
    featured: false,
    imageUrl: '/images/project-3.jpg',
    status: 'published',
    slug: 'weather-dashboard',
    createdAt: '2024-01-05T00:00:00.000Z',
  }
];

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockApi = {
  getProjects: async (): Promise<ApiResponse<Project[]>> => {
    await delay(500);
    return {
      success: true,
      data: mockProjects.filter(p => p.status === 'published')
    };
  },

  getFeaturedProjects: async (): Promise<ApiResponse<Project[]>> => {
    await delay(500);
    return {
      success: true,
      data: mockProjects.filter(p => p.featured && p.status === 'published')
    };
  },

  sendContactMessage: async (message: ContactMessage): Promise<ApiResponse<null>> => {
    await delay(1000);
    console.log('Contact message:', message);
    
    // Simulate API call
    const success = Math.random() > 0.2;
    
    return {
      success,
      message: success 
        ? 'Thank you for your message! I will get back to you soon.'
        : 'Failed to send message. Please try again.'
    };
  }
};