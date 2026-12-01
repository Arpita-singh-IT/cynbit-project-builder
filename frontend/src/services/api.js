const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');
const TOKEN_STORAGE_KEY = 'cynbit_admin_token';

export function getAdminToken() {
  return sessionStorage.getItem(TOKEN_STORAGE_KEY) || '';
}

export function setAdminToken(token) {
  if (token) {
    sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
  } else {
    sessionStorage.removeItem(TOKEN_STORAGE_KEY);
  }
}

async function request(path, options = {}) {
  const url = `${API_BASE_URL}${path}`;
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (options.auth) {
    const token = getAdminToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  let response;
  try {
    response = await fetch(url, {
      method: options.method || 'GET',
      headers,
      body: options.body ? JSON.stringify(options.body) : undefined,
    });
  } catch {
    throw new Error(
      'Unable to reach the Cynbit API server. Please ensure the backend is running.'
    );
  }

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    const err = new Error(
      (payload && payload.message) || `Request failed with status ${response.status}`
    );
    err.status = response.status;
    err.errors = payload?.errors || null;
    throw err;
  }

  return payload;
}

export const enquiryApi = {
  submit(data) {
    return request('/api/enquiries', {
      method: 'POST',
      body: data,
    });
  },

  list(params = {}) {
    const searchParams = new URLSearchParams();
    if (params.status && params.status !== 'All') {
      searchParams.set('status', params.status);
    }
    if (params.category && params.category !== 'All') {
      searchParams.set('category', params.category);
    }
    if (params.search && params.search.trim()) {
      searchParams.set('search', params.search.trim());
    }
    const query = searchParams.toString();
    return request(`/api/enquiries${query ? `?${query}` : ''}`, {
      auth: true,
    });
  },

  getById(id) {
    return request(`/api/enquiries/${encodeURIComponent(id)}`, {
      auth: true,
    });
  },

  updateStatus(id, status) {
    return request(`/api/enquiries/${encodeURIComponent(id)}/status`, {
      method: 'PATCH',
      body: { status },
      auth: true,
    });
  },

  remove(id) {
    return request(`/api/enquiries/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      auth: true,
    });
  },
};

export const adminAuthApi = {
  login(credentials) {
    return request('/api/admin/login', {
      method: 'POST',
      body: credentials,
    });
  },

  verify() {
    return request('/api/admin/verify', {
      auth: true,
    });
  },
};
