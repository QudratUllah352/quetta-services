import { createContext, useContext, useState, useEffect } from 'react';
import API from '../api/axios';

// 1. Create the context
const AuthContext = createContext();

// 2. Provider component — wraps the whole app
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [loading, setLoading] = useState(true);

  // On first load, if token exists, fetch the current user profile
  useEffect(() => {
    const fetchUser = async () => {
      if (token) {
        try {
          const { data } = await API.get('/auth/me');
          setUser(data.user);
        } catch {
          // Token is invalid or expired — clear everything
          logout();
        }
      }
      setLoading(false);
    };
    fetchUser();
  }, [token]);

  // Register: create account, save token and user to state + localStorage
  const register = async (formData) => {
    const { data } = await API.post('/auth/register', formData);
    localStorage.setItem('token', data.token);
    setToken(data.token);
    setUser(data.user);
    return data;
  };

  // Login: authenticate, save token and user
  const login = async (formData) => {
    const { data } = await API.post('/auth/login', formData);
    localStorage.setItem('token', data.token);
    setToken(data.token);
    setUser(data.user);
    return data;
  };

  // Logout: clear token and user from state and localStorage
  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// 3. Custom hook for easy access
export const useAuth = () => useContext(AuthContext);
