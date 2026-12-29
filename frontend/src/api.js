import axios from 'axios';

const TOKEN_KEY = 'token';

export const api = axios.create({ baseURL: import.meta.env.VITE_API_URL });

// Send the login token with every request.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const saveToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const removeToken = () => localStorage.removeItem(TOKEN_KEY);

// Turns any failed request into one sentence for the user.
export function errorMessage(error) {
  return (
    error.response?.data?.message ??
    'We can’t reach the server. Check your connection and try again.'
  );
}
