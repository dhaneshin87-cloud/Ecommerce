import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const signUp = async (userData) => {
    try {
      const response = await authAPI.signup({
        ...userData,
        role: userData.role || 'user' // Include role from form
      });
      
      const newUser = {
        id: response.user.id,
        name: response.user.name,
        email: response.user.email,
        role: response.user.role, // Use role from API response
        isAdmin: response.user.role === 'admin', // Set isAdmin based on role
        token: response.token
      };
      
      setUser(newUser);
      localStorage.setItem('user', JSON.stringify(newUser));
      return { success: true, user: newUser };
    } catch (error) {
      return { success: false, error: error.message || 'Sign up failed' };
    }
  };

  const signIn = async (email, password) => {
    try {
      const response = await authAPI.login(email, password);
      
      const userData = {
        id: response.user.id,
        name: response.user.name,
        email: response.user.email,
        role: response.user.role, // Use role from API response
        isAdmin: response.user.role === 'admin', // Set isAdmin based on role
        token: response.token
      };
      
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      return { success: true, user: userData };
    } catch (error) {
      return { success: false, error: error.message || 'Sign in failed' };
    }
  };

  const signOut = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const value = {
    user,
    signUp,
    signIn,
    signOut,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
