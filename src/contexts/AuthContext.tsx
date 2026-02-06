'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Teacher, Student, AuthContextType } from '@/types';

// Import dummy data
import teachersData from '@/data/teachers.json';
import studentsData from '@/data/students.json';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<Teacher | Student | null>(null);
  const [userType, setUserType] = useState<'teacher' | 'student' | null>(null);
  const [loading, setLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedUserType = localStorage.getItem('userType');
    
    if (savedUser && savedUserType) {
      setUser(JSON.parse(savedUser));
      setUserType(savedUserType as 'teacher' | 'student');
    }
    
    setLoading(false);
  }, []);

  const login = async (email: string, password: string, type: 'teacher' | 'student'): Promise<boolean> => {
    setLoading(true);
    
    try {
      let foundUser = null;
      
      if (type === 'teacher') {
        foundUser = teachersData.find(
          teacher => teacher.email === email && teacher.password === password
        );
      } else {
        foundUser = studentsData.find(
          student => student.email === email && student.password === password
        );
      }
      
      if (foundUser) {
        setUser(foundUser);
        setUserType(type);
        
        // Save to localStorage
        localStorage.setItem('user', JSON.stringify(foundUser));
        localStorage.setItem('userType', type);
        
        setLoading(false);
        return true;
      }
      
      setLoading(false);
      return false;
    } catch (error) {
      console.error('Login error:', error);
      setLoading(false);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setUserType(null);
    localStorage.removeItem('user');
    localStorage.removeItem('userType');
  };

  const value: AuthContextType = {
    user,
    userType,
    login,
    logout,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};