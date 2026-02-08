const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

// Helper function to get auth token
const getAuthToken = (): string | null => {
  return localStorage.getItem('auth_token');
};

// Helper function to set auth token
export const setAuthToken = (token: string): void => {
  localStorage.setItem('auth_token', token);
};

// Helper function to remove auth token
export const removeAuthToken = (): void => {
  localStorage.removeItem('auth_token');
};

// Helper function for API calls
async function apiCall<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<{ data?: T; error?: string }> {
  try {
    const token = getAuthToken();
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      return { error: data.error || 'An error occurred' };
    }

    return { data };
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'Network error' };
  }
}

// Auth API
export const authAPI = {
  signUp: async (email: string, password: string) => {
    const result = await apiCall<{ user: any; token: string }>('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    if (result.data?.token) {
      setAuthToken(result.data.token);
    }

    return result;
  },

  signIn: async (email: string, password: string) => {
    const result = await apiCall<{ user: any; token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    if (result.data?.token) {
      setAuthToken(result.data.token);
    }

    return result;
  },

  getCurrentUser: async () => {
    return apiCall<{ user: any }>('/auth/me');
  },

  signOut: () => {
    removeAuthToken();
  },
};

// Food Items API
export const foodItemsAPI = {
  getAll: async () => {
    return apiCall<{ foodItems: any[] }>('/food-items');
  },

  getById: async (id: string) => {
    return apiCall<{ foodItem: any }>(`/food-items/${id}`);
  },
};

// Cart API
export const cartAPI = {
  getAll: async () => {
    return apiCall<{ cartItems: any[] }>('/cart');
  },

  add: async (foodItemId: string, quantity: number = 1) => {
    return apiCall<{ cartItem: any }>('/cart', {
      method: 'POST',
      body: JSON.stringify({ food_item_id: foodItemId, quantity }),
    });
  },

  updateQuantity: async (id: string, quantity: number) => {
    return apiCall<{ cartItem: any }>(`/cart/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ quantity }),
    });
  },

  remove: async (id: string) => {
    return apiCall<{ message: string }>(`/cart/${id}`, {
      method: 'DELETE',
    });
  },
};

// Addresses API
export const addressesAPI = {
  getAll: async () => {
    return apiCall<{ addresses: any[] }>('/addresses');
  },

  getById: async (id: string) => {
    return apiCall<{ address: any }>(`/addresses/${id}`);
  },

  create: async (addressData: any) => {
    return apiCall<{ address: any }>('/addresses', {
      method: 'POST',
      body: JSON.stringify(addressData),
    });
  },

  update: async (id: string, addressData: any) => {
    return apiCall<{ address: any }>(`/addresses/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(addressData),
    });
  },

  remove: async (id: string) => {
    return apiCall<{ message: string }>(`/addresses/${id}`, {
      method: 'DELETE',
    });
  },
};

