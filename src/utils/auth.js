/**
 * Token Lifecycle Management
 */

export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem('authToken', token);
    document.cookie = `authToken=${token}; path=/; Secure; SameSite=Strict`;
  }
};

export const getAuthToken = () => {
  return localStorage.getItem('authToken');
};

export const removeAuthToken = () => {
  localStorage.removeItem('authToken');
  document.cookie = 'authToken=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
};

export const decodeToken = (token) => {
  try {
    const payload = token.split('.')[1];
    const decoded = JSON.parse(atob(payload));
    return decoded;
  } catch {
    return null;
  }
};

export const isTokenExpired = (token) => {
  const decoded = decodeToken(token);
  if (!decoded || !decoded.exp) return true;
  return decoded.exp * 1000 < Date.now();
};

export const loginUser = async (credentials) => {
  // Mock backend API
  const response = await fetch('http://localhost:5000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });
  if (!response.ok) throw new Error('Invalid credentials');
  const data = await response.json();
  return data; // { token, user }
};

export const refreshAccessToken = async () => {
  const refreshToken = localStorage.getItem('refreshToken');
  if (!refreshToken) throw new Error('No refresh token');

  // Mock refresh
  const response = await fetch('http://localhost:5000/api/auth/refresh', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken }),
  });
  if (!response.ok) throw new Error('Refresh failed');
  const data = await response.json();
  setAuthToken(data.token);
  return data.token;
};

export const logoutUser = async () => {
  try {
    const token = getAuthToken();
    if (token) {
      await fetch('http://localhost:5000/api/auth/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
    }
  } catch {}
  removeAuthToken();
  localStorage.removeItem('refreshToken');
};

export const loadUserFromToken = (token) => {
  if (!token || isTokenExpired(token)) return null;
  const decoded = decodeToken(token);
  return decoded ? { id: decoded.sub || '1', email: decoded.email || 'user@example.com', name: decoded.name || 'User' } : null;
};
