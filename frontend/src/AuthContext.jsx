import { createContext, useContext, useEffect, useState } from 'react';
import { api, errorMessage, getToken, removeToken, saveToken } from './api.js';

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

// Keeps the logged-in user available to every page.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(getToken()));
  const [error, setError] = useState('');

  function logOut() {
    removeToken();
    setUser(null);
  }

  // If the server says the token is no longer valid, log out.
  useEffect(() => {
    const id = api.interceptors.response.use(undefined, (failure) => {
      if (failure.response?.status === 401) logOut();
      return Promise.reject(failure);
    });
    return () => api.interceptors.response.eject(id);
  }, []);

  // After a page refresh, use the saved token to load the user again.
  useEffect(() => {
    if (!getToken()) return;
    api
      .get('/users/me')
      .then((response) => setUser(response.data))
      .catch((failure) => {
        if (failure.response?.status !== 401) setError(errorMessage(failure));
      })
      .finally(() => setLoading(false));
  }, []);

  // path is "/auth/login" or "/auth/register"
  async function logIn(path, details) {
    const { data } = await api.post(path, details);
    saveToken(data.token);
    setUser(data.user);
  }

  return (
    <AuthContext.Provider value={{ user, setUser, loading, error, logIn, logOut }}>
      {children}
    </AuthContext.Provider>
  );
}
