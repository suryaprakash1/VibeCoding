'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

export default function Home() {
  const router = useRouter();
  const { user, userType, loading } = useAuth();

  useEffect(() => {
    if (!loading) {
      if (user && userType) {
        // Redirect authenticated users to their respective dashboards
        if (userType === 'teacher') {
          router.push('/teacher/dashboard');
        } else if (userType === 'student') {
          router.push('/student/dashboard');
        }
      } else {
        // Redirect unauthenticated users to login
        router.push('/login');
      }
    }
  }, [user, userType, loading, router]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading School Management System...</p>
      </div>
    </div>
  );
}
