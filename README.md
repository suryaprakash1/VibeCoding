# School Management System

A comprehensive responsive school management system built with Next.js and TypeScript, featuring separate portals for teachers and students with authentication and academic performance tracking.

## Features

### 🏫 General Features
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Authentication System** - Secure login for both teachers and students
- **Modern UI** - Clean and intuitive interface built with Tailwind CSS
- **TypeScript Support** - Type-safe development with full TypeScript integration

### 👨‍🏫 Teacher Portal
- **Student Management** - View complete list of assigned students
- **Student Information** - Access detailed student profiles including:
  - Personal information (name, roll number, email)
  - Contact details (parent contact, address)
  - Academic performance across subjects
- **Marks Overview** - View student exam results, grades, and percentages
- **Class Management** - Manage students within assigned classes

### 🎓 Student Portal
- **Personal Dashboard** - View personal information and academic status
- **Academic Results** - Access detailed marks and performance:
  - Subject-wise breakdown of scores
  - Individual exam results (mid-term, final, quizzes)
  - Overall percentage and grade calculation
  - Progress visualization with charts
- **Performance Tracking** - Monitor academic progress over time

## Technology Stack

- **Frontend Framework**: Next.js 16.1.6 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **Authentication**: Custom JWT-based authentication
- **Data**: JSON-based dummy data (easily replaceable with database)
- **Development Tools**: ESLint for code quality

## Project Structure

```
school-management/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/                # API routes
│   │   │   ├── auth/login/     # Authentication endpoint
│   │   │   ├── students/       # Student data API
│   │   │   └── marks/          # Academic marks API
│   │   ├── login/              # Login page
│   │   ├── teacher/dashboard/  # Teacher dashboard
│   │   ├── student/dashboard/  # Student dashboard
│   │   ├── layout.tsx          # Root layout with AuthProvider
│   │   └── page.tsx            # Home page with routing logic
│   ├── contexts/
│   │   └── AuthContext.tsx     # Authentication context
│   ├── data/                   # Dummy data files
│   │   ├── teachers.json       # Teacher accounts
│   │   ├── students.json       # Student accounts
│   │   └── marks.json          # Academic marks
│   └── types/
│       └── index.ts            # TypeScript interfaces
├── package.json                # Dependencies and scripts
├── tailwind.config.js          # Tailwind CSS configuration
└── README.md                   # Project documentation
```

## Getting Started

### Prerequisites
- Node.js 18.x or later
- npm, yarn, pnpm, or bun

### Installation

1. **Clone and navigate to the project**:
   ```bash
   cd school-management
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

### Demo Accounts

The system includes pre-configured demo accounts for testing:

#### Teacher Accounts
- **Email**: `john.smith@school.edu` | **Password**: `teacher123`
  - Subject: Mathematics | Class: Class 10A
- **Email**: `sarah.johnson@school.edu` | **Password**: `teacher456`
  - Subject: English Literature | Class: Class 10B
- **Email**: `michael.brown@school.edu` | **Password**: `teacher789`
  - Subject: Science | Class: Class 9A

#### Student Accounts
- **Email**: `emma.davis@student.school.edu` | **Password**: `student123`
  - Class: Class 10A | Roll No: 101
- **Email**: `james.wilson@student.school.edu` | **Password**: `student456`
  - Class: Class 10A | Roll No: 102
- **Email**: `olivia.martinez@student.school.edu` | **Password**: `student789`
  - Class: Class 10B | Roll No: 201

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint for code quality

## API Endpoints

### Authentication
- `POST /api/auth/login` - Authenticate users (teachers/students)

### Students
- `GET /api/students` - Get all students
- `GET /api/students?teacherId={id}` - Get students by teacher
- `GET /api/students?studentId={id}` - Get specific student

### Academic Marks
- `GET /api/marks` - Get all marks
- `GET /api/marks?studentId={id}` - Get marks for specific student
- `GET /api/marks?studentId={id}&subject={name}` - Get marks by student and subject

## Features in Detail

### Authentication System
- Session-based authentication using localStorage
- Role-based access control (teacher/student)
- Automatic redirection based on user type
- Secure password validation

### Responsive Design
- Mobile-first approach
- Responsive navigation and layouts
- Touch-friendly interface elements
- Optimized for various screen sizes

### Data Management
- JSON-based dummy data for easy testing
- Structured data models with TypeScript interfaces
- Api routes for data access
- Easy integration point for database replacement

## Customization

### Adding New Features
1. **New Pages**: Add routes in `src/app/`
2. **API Endpoints**: Create new routes in `src/app/api/`
3. **Data Models**: Update TypeScript interfaces in `src/types/`
4. **Styling**: Modify Tailwind classes or add custom CSS

### Database Integration
To replace dummy data with a real database:
1. Replace JSON files in `src/data/` with database queries
2. Update API routes to use database connections
3. Modify authentication to use database validation
4. Add environment variables for database configuration

## Deployment

### Production Build
```bash
npm run build
npm run start
```

### Deploy to Vercel
The project is optimized for deployment on Vercel:
1. Push code to GitHub repository
2. Import project in Vercel dashboard
3. Deploy with default settings

### Environment Variables
For production deployment, set up environment variables for:
- Database connections
- Authentication secrets
- External API keys

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## Support

For questions or support:
- Check the [Next.js Documentation](https://nextjs.org/docs)
- Review the [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- Explore [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## License

This project is built as a demonstration of a school management system and is available for educational and commercial use.
