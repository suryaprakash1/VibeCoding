'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Teacher, Student, StudentMarks } from '@/types';

export default function TeacherDashboard() {
  const { user, userType, logout } = useAuth();
  const router = useRouter();
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [studentMarks, setStudentMarks] = useState<StudentMarks[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || userType !== 'teacher') {
      router.push('/login');
      return;
    }
    
    fetchStudents();
  }, [user, userType, router]);

  const fetchStudents = async () => {
    try {
      const response = await fetch(`/api/students?teacherId=${user?.id}`);
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.error('Error fetching students:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStudentMarks = async (studentId: string) => {
    try {
      const response = await fetch(`/api/marks?studentId=${studentId}`);
      const data = await response.json();
      setStudentMarks(data);
    } catch (error) {
      console.error('Error fetching student marks:', error);
    }
  };

  const handleStudentClick = (student: Student) => {
    setSelectedStudent(student);
    fetchStudentMarks(student.id);
  };

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  const teacher = user as Teacher;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Teacher Dashboard</h1>
              <p className="text-sm text-gray-600">Welcome, {teacher.name}</p>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">
                {teacher.subject} | {teacher.class}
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Students List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm">
              <div className="p-6 border-b">
                <h2 className="text-lg font-semibold text-gray-900">
                  My Students ({students.length})
                </h2>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {students.map((student) => (
                  <div
                    key={student.id}
                    onClick={() => handleStudentClick(student)}
                    className={`p-4 border-b cursor-pointer hover:bg-gray-50 transition duration-200 ${
                      selectedStudent?.id === student.id ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium text-gray-900">{student.name}</h3>
                        <p className="text-sm text-gray-600">Roll No: {student.rollNo}</p>
                        <p className="text-xs text-gray-500">{student.email}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Student Details */}
          <div className="lg:col-span-2">
            {selectedStudent ? (
              <div className="space-y-6">
                {/* Student Info */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">
                    Student Information
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Name</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedStudent.name}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Roll Number</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedStudent.rollNo}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Email</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedStudent.email}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Class</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedStudent.class}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Parent Contact</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedStudent.parentContact}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Address</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedStudent.address}</p>
                    </div>
                  </div>
                </div>

                {/* Student Marks */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">
                    Academic Performance
                  </h2>
                  {studentMarks.length > 0 ? (
                    <div className="space-y-4">
                      {studentMarks.map((mark) => (
                        <div key={mark.id} className="border rounded-lg p-4">
                          <div className="flex justify-between items-start mb-3">
                            <h3 className="font-medium text-gray-900">{mark.subject}</h3>
                            <div className="text-right">
                              <span className="text-lg font-semibold text-blue-600">
                                {mark.percentage.toFixed(1)}%
                              </span>
                              <span className="ml-2 px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                                Grade {mark.grade}
                              </span>
                            </div>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            {mark.marks.map((exam, index) => (
                              <div key={index} className="bg-gray-50 p-3 rounded">
                                <p className="font-medium text-sm text-gray-900">{exam.exam}</p>
                                <p className="text-sm text-gray-600">
                                  {exam.score}/{exam.maxScore}
                                </p>
                                <p className="text-xs text-gray-500">{exam.date}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-center py-8">
                      No marks available for this student
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-sm p-8 text-center">
                <div className="text-gray-500">
                  <svg className="mx-auto h-12 w-12 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <p className="text-lg">Select a student to view details</p>
                  <p className="text-sm mt-2">Click on any student from the list to see their information and academic performance.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}