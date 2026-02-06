import { NextRequest, NextResponse } from 'next/server';
import teachersData from '@/data/teachers.json';
import studentsData from '@/data/students.json';

export async function POST(request: NextRequest) {
  try {
    const { email, password, userType } = await request.json();
    
    if (!email || !password || !userType) {
      return NextResponse.json(
        { error: 'Email, password, and user type are required' },
        { status: 400 }
      );
    }
    
    let user = null;
    
    if (userType === 'teacher') {
      user = teachersData.find(
        teacher => teacher.email === email && teacher.password === password
      );
    } else if (userType === 'student') {
      user = studentsData.find(
        student => student.email === email && student.password === password
      );
    }
    
    if (!user) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }
    
    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;
    
    return NextResponse.json({
      user: userWithoutPassword,
      userType,
      message: 'Login successful'
    });
    
  } catch (error) {
    console.error('Login API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}