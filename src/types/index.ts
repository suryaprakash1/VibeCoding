export interface Teacher {
  id: string;
  name: string;
  email: string;
  password: string;
  subject: string;
  class: string;
  phone: string;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  password: string;
  class: string;
  rollNo: string;
  parentContact: string;
  address: string;
  teacherId: string;
}

export interface ExamResult {
  exam: string;
  score: number;
  maxScore: number;
  date: string;
}

export interface StudentMarks {
  id: string;
  studentId: string;
  subject: string;
  marks: ExamResult[];
  totalMarks: number;
  totalMaxMarks: number;
  percentage: number;
  grade: string;
}

export interface AuthContextType {
  user: Teacher | Student | null;
  userType: 'teacher' | 'student' | null;
  login: (email: string, password: string, type: 'teacher' | 'student') => Promise<boolean>;
  logout: () => void;
  loading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
  userType: 'teacher' | 'student';
}