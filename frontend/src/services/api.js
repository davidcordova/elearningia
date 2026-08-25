/**
 * REST API Client for E-Learning IA para la Gestión Administrativa
 */

const API_BASE = '/api';

export async function request(endpoint, options = {}) {
  const token = localStorage.getItem('elearning_token') || 'user_1_ana.morales@empresa.pe';
  const defaultHeaders = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  };

  const config = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    }
  };

  try {
    const res = await fetch(`${API_BASE}${endpoint}`, config);
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || 'Error en la petición al servidor');
    }
    return data.data;
  } catch (err) {
    console.error(`API Error [${endpoint}]:`, err);
    throw err;
  }
}

export const api = {
  // Auth
  getCurrentUser: () => request('/auth/me'),
  listUsers: () => request('/auth/users'),
  login: async (email, password) => {
    const res = await request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    if (res.token) {
      localStorage.setItem('elearning_token', res.token);
    }
    return res;
  },
  register: async (userData) => {
    const res = await request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    });
    if (res.token) {
      localStorage.setItem('elearning_token', res.token);
    }
    return res;
  },
  logout: () => {
    localStorage.removeItem('elearning_token');
    localStorage.removeItem('elearning_user');
  },
  switchUser: async (userId) => {
    const res = await request('/auth/switch', {
      method: 'POST',
      body: JSON.stringify({ user_id: userId })
    });
    if (res.token) {
      localStorage.setItem('elearning_token', res.token);
      localStorage.setItem('elearning_user', JSON.stringify(res.user));
    }
    return res.user;
  },

  // Course & Lessons
  getCourse: () => request('/course'),
  getModules: () => request('/modules'),
  getModule: (id) => request(`/modules/${id}`),
  getLesson: (id) => request(`/lessons/${id}`),
  toggleLessonProgress: (id) => request(`/lessons/${id}/progress`, { method: 'POST' }),
  getPrompts: () => request('/prompts'),
  getPractices: () => request('/practices'),

  // Submissions
  getSubmissions: () => request('/submissions'),
  getSubmission: (id) => request(`/submissions/${id}`),
  submitPractice: (data) => request('/submissions', {
    method: 'POST',
    body: JSON.stringify(data)
  }),
  uploadFile: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const token = localStorage.getItem('elearning_token') || 'user_1_ana.morales@empresa.pe';

    const res = await fetch(`${API_BASE}/submissions/upload`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: formData
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Error al subir archivo');
    return data.data;
  },

  // Tutor / Grading
  getPendingSubmissions: () => request('/grading/pending'),
  evaluateSubmission: (data) => request('/grading/evaluate', {
    method: 'POST',
    body: JSON.stringify(data)
  }),

  // Analytics
  getAnalytics: () => request('/analytics/dashboard'),

  // Certificates
  getMyCertificates: () => request('/certificates/my'),
  verifyCertificate: (code) => request(`/certificates/${code}`),

  // Account Management
  updateProfile: (profileData) => request('/auth/profile', {
    method: 'PUT',
    body: JSON.stringify(profileData)
  }),

  // Admin Management
  getAdminStats: () => request('/admin/stats'),
  createAdminUser: (userData) => request('/admin/users', {
    method: 'POST',
    body: JSON.stringify(userData)
  }),
  updateAdminUser: (id, userData) => request(`/admin/users/${id}`, {
    method: 'PUT',
    body: JSON.stringify(userData)
  }),
  deleteAdminUser: (id) => request(`/admin/users/${id}`, {
    method: 'DELETE'
  })
};
