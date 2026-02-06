'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Student, StudentMarks } from '@/types';

export default function StudentDashboard() {
  const { user, userType, logout } = useAuth();
  const router = useRouter();
  const [marks, setMarks] = useState<StudentMarks[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || userType !== 'student') {
      router.push('/login');
      return;
    }
    
    fetchMarks();
  }, [user, userType, router]);

  const fetchMarks = async () => {
    try {
      const response = await fetch(`/api/marks?studentId=${user?.id}`);
      const data = await response.json();
      setMarks(data);
    } catch (error) {
      console.error('Error fetching marks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const calculateOverallPerformance = () => {
    if (marks.length === 0) return { percentage: 0, grade: 'N/A' };
    
    const totalPercentage = marks.reduce((sum, mark) => sum + mark.percentage, 0);
    const averagePercentage = totalPercentage / marks.length;
    
    let grade = 'F';
    if (averagePercentage >= 90) grade = 'A+';
    else if (averagePercentage >= 85) grade = 'A';
    else if (averagePercentage >= 80) grade = 'A-';
    else if (averagePercentage >= 75) grade = 'B+';
    else if (averagePercentage >= 70) grade = 'B';
    else if (averagePercentage >= 65) grade = 'B-';
    else if (averagePercentage >= 60) grade = 'C';
    
    return { percentage: averagePercentage, grade };
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  const student = user as Student;
  const overall = calculateOverallPerformance();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Student Portal</h1>
              <p className="text-sm text-gray-600">Welcome, {student.name}</p>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">
                {student.class} | Roll No: {student.rollNo}
              </span>
              <button
                onClick={handleLogout}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition duration-200"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Student Info Card */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Personal Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Full Name</label>
              <p className="mt-1 text-sm text-gray-900">{student.name}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <p className="mt-1 text-sm text-gray-900">{student.email}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Class</label>
              <p className="mt-1 text-sm text-gray-900">{student.class}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Roll Number</label>
              <p className="mt-1 text-sm text-gray-900">{student.rollNo}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Parent Contact</label>
              <p className="mt-1 text-sm text-gray-900">{student.parentContact}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Address</label>
              <p className="mt-1 text-sm text-gray-900">{student.address}</p>
            </div>
          </div>
        </div>

        {/* Overall Performance */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Overall Academic Performance
          </h2>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-3xl font-bold text-blue-600">
                {overall.percentage.toFixed(1)}%
              </p>
              <p className="text-gray-600">Overall Percentage</p>
            </div>
            <div className="text-right">
              <span className="px-4 py-2 text-xl font-bold rounded-full bg-green-100 text-green-800">
                Grade {overall.grade}
              </span>
            </div>
          </div>
        </div>

        {/* Academic Results */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            Academic Results
          </h2>
          {marks.length > 0 ? (
            <div className="space-y-6">
              {marks.map((mark) => (
                <div key={mark.id} className="border rounded-lg p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">{mark.subject}</h3>
                    <div className="text-right">
                      <span className="text-2xl font-bold text-blue-600">
                        {mark.percentage.toFixed(1)}%
                      </span>
                      <span className="ml-3 px-3 py-1 text-sm font-medium rounded-full bg-green-100 text-green-800">
                        Grade {mark.grade}
                      </span>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Overall Progress</span>
                      <span>{mark.totalMarks}/{mark.totalMaxMarks}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${mark.percentage}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {mark.marks.map((exam, index) => (
                      <div key={index} className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-medium text-gray-900">{exam.exam}</h4>
                          <span className="text-sm text-gray-500">{exam.date}</span>
                        </div>
                        <div className="flex justify-between items-end">
                          <span className="text-lg font-semibold text-gray-900">
                            {exam.score}/{exam.maxScore}
                          </span>
                          <span className="text-sm text-gray-600">
                            {((exam.score / exam.maxScore) * 100).toFixed(1)}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="text-lg text-gray-500">No results available</p>
              <p className="text-sm text-gray-400 mt-2">Your academic results will appear here once they are published.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}