// src/services/api.js

const API_BASE_URL = process.env.NODE_ENV === 'production' ? '' : 'http://localhost:5000';

// API utility functions
const api = {
  // Auth endpoints
  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/api/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    return await response.json();
  },

  // Dashboard endpoints
  getDashboardStats: async (token) => {
    const response = await fetch(`${API_BASE_URL}/api/admin/dashboard-stats`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    return await response.json();
  },

  // Device endpoints
  getDevices: async (token) => {
    const response = await fetch(`${API_BASE_URL}/api/admin/devices`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    return await response.json();
  },

  createDevice: async (token, deviceData) => {
    const response = await fetch(`${API_BASE_URL}/api/admin/devices`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(deviceData)
    });
    return await response.json();
  },

  updateDevice: async (token, deviceId, deviceData) => {
    const response = await fetch(`${API_BASE_URL}/api/admin/devices/${deviceId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(deviceData)
    });
    return await response.json();
  },

  deleteDevice: async (token, deviceId) => {
    const response = await fetch(`${API_BASE_URL}/api/admin/devices/${deviceId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    return await response.json();
  },

  // Repair endpoints
  getRepairsForDevice: async (token, deviceId) => {
    const response = await fetch(`${API_BASE_URL}/api/admin/devices/${deviceId}/repairs`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    return await response.json();
  },

  createRepair: async (token, repairData) => {
    const response = await fetch(`${API_BASE_URL}/api/admin/repairs`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(repairData)
    });
    return await response.json();
  },

  updateRepair: async (token, repairId, repairData) => {
    const response = await fetch(`${API_BASE_URL}/api/admin/repairs/${repairId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(repairData)
    });
    return await response.json();
  },

  deleteRepair: async (token, repairId) => {
    const response = await fetch(`${API_BASE_URL}/api/admin/repairs/${repairId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    return await response.json();
  },

  // Settings endpoints
  getSettings: async (token) => {
    const response = await fetch(`${API_BASE_URL}/api/admin/settings`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    return await response.json();
  },

  updateSettings: async (token, settingsData) => {
    const response = await fetch(`${API_BASE_URL}/api/admin/settings`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(settingsData)
    });
    return await response.json();
  },

  // Upload image
  uploadImage: async (token, imageFile) => {
    const formData = new FormData();
    formData.append('image', imageFile);
    
    const response = await fetch(`${API_BASE_URL}/api/admin/upload-image`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: formData
    });
    return await response.json();
  }
};

export default api;