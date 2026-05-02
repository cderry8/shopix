// Utility functions for authentication

// Check if we're on the client side
const isClient = typeof window !== 'undefined';

export const getToken = () => {
  if (!isClient) return null;
  return localStorage.getItem('token') || sessionStorage.getItem('token');
};

export const getUser = () => {
  if (!isClient) return null;
  const userStr = localStorage.getItem('shopix_user') || sessionStorage.getItem('shopix_user');
  return userStr ? JSON.parse(userStr) : null;
};

export const isAuthenticated = () => {
  return Boolean(getToken());
};

export const setAuthData = (token, user, rememberMe = false) => {
  if (!isClient) return;
  
  const storage = rememberMe ? localStorage : sessionStorage;
  storage.setItem('token', token);
  storage.setItem('shopix_user', JSON.stringify(user));
};

export const clearAuthData = () => {
  if (!isClient) return;
  
  localStorage.removeItem('token');
  localStorage.removeItem('shopix_user');
  sessionStorage.removeItem('token');
  sessionStorage.removeItem('shopix_user');
};
