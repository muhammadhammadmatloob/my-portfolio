const API_URL = import.meta.env.VITE_API_URL || '/api';

async function request(path, options = {}) {
  const token = localStorage.getItem('hammadspace_token');
  const isFormData = options.body instanceof FormData;
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {})
    }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Request failed. Please try again.');
  }
  return data;
}

export const api = {
  getPortfolio: () => request('/portfolio'),
  sendMessage: (payload) =>
    request('/contact', { method: 'POST', body: JSON.stringify(payload) }),
  trackVisit: (path) =>
    request('/analytics/visit', {
      method: 'POST',
      body: JSON.stringify({ path, referrer: document.referrer || '' })
    }).catch(() => null),
  login: (payload) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  me: () => request('/auth/me'),
  adminStats: () => request('/admin/stats'),
  list: (resource) => request(`/admin/${resource}`),
  create: (resource, payload) =>
    request(`/admin/${resource}`, { method: 'POST', body: JSON.stringify(payload) }),
  update: (resource, id, payload) =>
    request(`/admin/${resource}/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  remove: (resource, id) => request(`/admin/${resource}/${id}`, { method: 'DELETE' }),
  uploadImage: (file) => {
    const form = new FormData();
    form.append('image', file);
    return request('/admin/upload', { method: 'POST', body: form });
  }
};
