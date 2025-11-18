// src/utils/authUtils.js

export const handleAuthError = (error, navigate) => {
  if (error.response && error.response.status === 401) {
    const data = error.response.data;
    
    // Check if it's a session expired due to password change
    if (data.requiresLogin) {
      localStorage.removeItem('adminToken');
      navigate('/admin/login', { 
        state: { message: data.message || 'Session expired. Please login again.' } 
      });
      return true;
    }
    
    // Regular 401 - unauthorized
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
    return true;
  }
  return false;
};

export const makeAuthenticatedRequest = async (url, options = {}) => {
  const token = localStorage.getItem('adminToken');
  
  const response = await fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });
  
  if (response.status === 401) {
    const data = await response.json();
    if (data.requiresLogin) {
      throw { 
        response: { 
          status: 401, 
          data 
        } 
      };
    }
  }
  
  return response;
};