const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const getAuthToken = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user).token : null;
};

const apiRequest = async (endpoint, options = {}) => {
  const token = getAuthToken();
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
};

export const authAPI = {
  signup: async (userData) => {
    return apiRequest('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  login: async (email, password) => {
    return apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },
};

export const productAPI = {
  create: async (productData) => {
    return apiRequest('/products/create', {
      method: 'POST',
      body: JSON.stringify(productData),
    });
  },

  update: async (id, productData) => {
    return apiRequest(`/products/update/${id}`, {
      method: 'PUT',
      body: JSON.stringify(productData),
    });
  },

  delete: async (id) => {
    return apiRequest(`/products/delete/${id}`, {
      method: 'DELETE',
    });
  },

  list: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/products/list${queryString ? `?${queryString}` : ''}`);
  },

  details: async (id) => {
    return apiRequest(`/products/detail/${id}`);
  },
};

export const cartAPI = {
  list: async () => {
    return apiRequest('/cart/list');
  },

  addItem: async (productId, quantity) => {
    return apiRequest('/cart/create', {
      method: 'POST',
      body: JSON.stringify({ productId, quantity }),
    });
  },

  updateItem: async (id, quantity) => {
    return apiRequest(`/cart/update/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ quantity }),
    });
  },

  deleteItem: async (id) => {
    return apiRequest(`/cart/delete/${id}`, {
      method: 'DELETE',
    });
  },
};

export const checkoutAPI = {
  checkout: async (checkoutData) => {
    return apiRequest('/checkout/checkout', {
      method: 'POST',
      body: JSON.stringify(checkoutData),
    });
  },

  summary: async (orderId) => {
    return apiRequest(`/summary/${orderId}`);
  },
};
