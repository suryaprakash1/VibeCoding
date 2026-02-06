import { NextRequest, NextResponse } from 'next/server';
import marksData from '@/data/marks.json';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const studentId = searchParams.get('studentId');
    const subject = searchParams.get('subject');
    
    if (studentId) {
      // Get marks for specific student
      let studentMarks = marksData.filter(mark => mark.studentId === studentId);
      
      if (subject) {
        // Filter by subject if provided
        studentMarks = studentMarks.filter(mark => 
          mark.subject.toLowerCase() === subject.toLowerCase()
        );
      }
      
      if (studentMarks.length === 0) {
        return NextResponse.json(
          { error: 'No marks found for this student' },
          { status: 404 }
        );
      }
      
      return NextResponse.json(studentMarks);
    }
    
    // Get all marks
    return NextResponse.json(marksData);
    
  } catch (error) {
    console.error('Marks API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}