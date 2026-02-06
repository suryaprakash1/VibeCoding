import { NextRequest, NextResponse } from 'next/server';
import studentsData from '@/data/students.json';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const teacherId = searchParams.get('teacherId');
    const studentId = searchParams.get('studentId');
    
    if (studentId) {
      // Get specific student
      const student = studentsData.find(s => s.id === studentId);
      if (!student) {
        return NextResponse.json(
          { error: 'Student not found' },
          { status: 404 }
        );
      }
      
      // Remove password from response
      const { password: _, ...studentWithoutPassword } = student;
      return NextResponse.json(studentWithoutPassword);
    }
    
    if (teacherId) {
      // Get students for specific teacher
      const teacherStudents = studentsData
        .filter(student => student.teacherId === teacherId)
        .map(({ password, ...student }) => student);
      
      return NextResponse.json(teacherStudents);
    }
    
    // Get all students (remove passwords)
    const allStudents = studentsData.map(({ password, ...student }) => student);
    return NextResponse.json(allStudents);
    
  } catch (error) {
    console.error('Students API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}