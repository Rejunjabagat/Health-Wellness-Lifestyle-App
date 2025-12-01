import { projectId, publicAnonKey } from './supabase/info';

const BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-38caf124`;

export async function apiRequest(
  endpoint: string,
  options: RequestInit = {},
  useAuth: boolean = true
) {
  const token = useAuth ? localStorage.getItem('access_token') : publicAnonKey;
  
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
      ...options.headers,
    },
  });

  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.error || 'API request failed');
  }

  return data;
}

// Auth API
export const authAPI = {
  signup: async (email: string, password: string, name: string, role: string = 'user') => {
    return apiRequest('/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password, name, role }),
    }, false);
  },
};

// User API
export const userAPI = {
  getProfile: async () => {
    return apiRequest('/user/profile', { method: 'GET' });
  },
  
  updateProfile: async (updates: any) => {
    return apiRequest('/user/profile', {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },
};

// Workout API
export const workoutAPI = {
  create: async (workout: any) => {
    return apiRequest('/workouts', {
      method: 'POST',
      body: JSON.stringify(workout),
    });
  },
  
  getAll: async () => {
    return apiRequest('/workouts', { method: 'GET' });
  },
  
  update: async (id: string, updates: any) => {
    return apiRequest(`/workouts/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },
  
  delete: async (id: string) => {
    return apiRequest(`/workouts/${id}`, { method: 'DELETE' });
  },
};

// Meal API
export const mealAPI = {
  create: async (meal: any) => {
    return apiRequest('/meals', {
      method: 'POST',
      body: JSON.stringify(meal),
    });
  },
  
  getAll: async () => {
    return apiRequest('/meals', { method: 'GET' });
  },
  
  update: async (id: string, updates: any) => {
    return apiRequest(`/meals/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },
  
  delete: async (id: string) => {
    return apiRequest(`/meals/${id}`, { method: 'DELETE' });
  },
};

// Mood API
export const moodAPI = {
  create: async (mood: any) => {
    return apiRequest('/moods', {
      method: 'POST',
      body: JSON.stringify(mood),
    });
  },
  
  getAll: async () => {
    return apiRequest('/moods', { method: 'GET' });
  },
};

// BMI API
export const bmiAPI = {
  create: async (data: any) => {
    return apiRequest('/bmi', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
  
  getAll: async () => {
    return apiRequest('/bmi', { method: 'GET' });
  },
};

// Health Tips API
export const healthTipsAPI = {
  getAll: async () => {
    return apiRequest('/health-tips', { method: 'GET' });
  },
  
  create: async (tip: any) => {
    return apiRequest('/admin/health-tips', {
      method: 'POST',
      body: JSON.stringify(tip),
    });
  },
};

// Admin API
export const adminAPI = {
  getUsers: async () => {
    return apiRequest('/admin/users', { method: 'GET' });
  },
  
  deleteUser: async (id: string) => {
    return apiRequest(`/admin/users/${id}`, { method: 'DELETE' });
  },
  
  getStats: async () => {
    return apiRequest('/admin/stats', { method: 'GET' });
  },
};
