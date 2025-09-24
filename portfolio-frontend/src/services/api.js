const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Generic API request function
const apiRequest = async (endpoint, options = {}) => {
  try {
    const url = `${API_BASE_URL}${endpoint}`;
    console.log('🌐 API Request URL:', url);
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    const data = await response.json();

    if (!response.ok) {
      // Throw an error with the server's error message if available
      const error = new Error(data.message || `HTTP error! status: ${response.status}`);
      error.status = response.status;
      error.data = data;
      throw error;
    }

    return data;
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
};

// Projects API
export const projectsApi = {
  // Get all projects
  getAll: () => {
    console.log('🚀 Making API call to fetch projects...');
    return apiRequest('/projects');
  },

  // Get project by ID
  getById: (id) => apiRequest(`/projects/${id}`),

  // Create new project (requires auth)
  create: (projectData, token) => apiRequest('/projects', {
    method: 'POST',
    body: JSON.stringify(projectData),
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }),

  // Update project (requires auth)
  update: (id, projectData, token) => apiRequest(`/projects/${id}`, {
    method: 'PUT',
    body: JSON.stringify(projectData),
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }),

  // Delete project (requires auth)
  delete: (id, token) => apiRequest(`/projects/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }),
};

// Contacts API
export const contactsApi = {
  // Get all contacts (requires auth)
  getAll: (token) => apiRequest('/contacts', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }),

  // Get contact by ID (requires auth)
  getById: (id, token) => apiRequest(`/contacts/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }),

  // Create new contact message (public)
  create: (contactData) => apiRequest('/contacts', {
    method: 'POST',
    body: JSON.stringify(contactData),
  }),

  // Update contact status (requires auth)
  updateStatus: (id, status, token) => apiRequest(`/contacts/${id}/status`, {
    method: 'PUT',
    body: JSON.stringify({ status }),
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }),

  // Delete contact (requires auth)
  delete: (id, token) => apiRequest(`/contacts/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }),
};

// Auth API
export const authApi = {
  // Login
  login: (credentials) => apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  }),

  // Register
  register: (userData) => apiRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  }),

  // Get current user profile
  getProfile: (token) => apiRequest('/auth/me', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }),

  // Update profile
  updateProfile: (userData, token) => apiRequest('/auth/profile', {
    method: 'PUT',
    body: JSON.stringify(userData),
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }),

  // Logout (client-side)
  logout: (token) => apiRequest('/auth/logout', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }),
};

export default {
  projects: projectsApi,
  contacts: contactsApi,
  auth: authApi,
};