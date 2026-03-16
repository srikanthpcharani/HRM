'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  onAuthStateChanged, 
  User, 
  signOut as firebaseSignOut 
} from 'firebase/auth';
import { auth } from '@/lib/firebase';
import api from '@/lib/axios';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  role: 'admin' | 'hr' | 'employee' | null;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState<'admin' | 'hr' | 'employee' | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      if (user) {
        try {
          // Sync with backend and get user role
          const token = await user.getIdToken();
          localStorage.setItem('token', token);
          console.log('Token stored, fetching user data from /me...');
          
          const response = await api.get('/me');
          console.log('Response from /me:', response.data);
          if (response.data && response.data.user) {
            setRole(response.data.user.role || 'employee');
          }
        } catch (error: any) {
          console.error('Error fetching user role:', error);
          console.error('Error details:', error.response?.data || error.message);
          setRole(null);
        }
      } else {
        localStorage.removeItem('token');
        setRole(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const logout = async () => {
    try {
      await firebaseSignOut(auth);
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setUser(null);
      setRole(null);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, role, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
