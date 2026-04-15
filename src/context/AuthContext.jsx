import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import { toast } from 'react-hot-toast';
import { setAuthToken, getAuthToken, logoutUser, loadUserFromToken, isTokenExpired } from '../utils/auth';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const sessionTimerRef = useRef(null);
  const inactivityTimerRef = useRef(null);

  const updateAuthState = useCallback((newToken, newUser) => {
    setToken(newToken);
    setUser(newUser);
    setAuthToken(newToken);
  }, []);

  const login = async (credentials) => {
    try {
      toast.loading('Logging in...', { id: 'login' });
      // Mock for demo - replace with real API
      const mockToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiZW1haWwiOiJqb2huLmRvZUBleGFtcGxlLmNvbSIsImlhdCI6MTUxNjIzOTAyMn0.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';
      const mockUser = { id: '123', name: 'John Doe', email: credentials.email };
      localStorage.setItem('refreshToken', 'mock-refresh');
      updateAuthState(mockToken, mockUser);
      toast.success('Login successful!', { id: 'login' });
      return mockUser;
    } catch (error) {
      toast.error('Invalid credentials', { id: 'login' });
      throw error;
    }
  };

  const logout = useCallback(async () => {
    toast.loading('Logging out...', { id: 'logout' });
    try {
      await logoutUser();
      updateAuthState(null, null);
      toast.success('Logged out successfully', { id: 'logout' });
    } catch (error) {
      toast.error('Logout failed', { id: 'logout' });
    }
    if (sessionTimerRef.current) clearTimeout(sessionTimerRef.current);
    if (inactivityTimerRef.current) clearTimeout(inactivityTimerRef.current);
  }, [updateAuthState]);

  const loadUserFromTokenFunc = useCallback(() => {
    const savedToken = getAuthToken();
    if (savedToken && !isTokenExpired(savedToken)) {
      const userData = loadUserFromToken(savedToken);
      updateAuthState(savedToken, userData);
      return userData;
    }
    return null;
  }, [updateAuthState]);

  useEffect(() => {
    setLoading(true);
    loadUserFromTokenFunc();
    setLoading(false);
  }, [loadUserFromTokenFunc]);

  const value = {
    user,
    token,
    loading,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;

