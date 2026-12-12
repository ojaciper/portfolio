export type BackendLink = {
  label: string
  href: string
}

export type BackendProject = {
  title: string
  subtitle: string
  summary: string
  stack: string[]
  links: BackendLink[]
}

export const backendProjects: BackendProject[] = [
  {
    title: 'Insighta Labs',
    subtitle: 'Profile Intelligence API',
    summary:
      'A backend API for managing user profiles and evaluating profile information through an intelligence and scoring system.',
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'Supabase', 'PostgreSQL'],
    links: [
      { label: 'GitHub', href: 'https://github.com/ojaciper/HNG-14-stage-3-backend' },
      { label: 'Swagger', href: 'https://hng-14-stage-3-backend.vercel.app/docs' },
    ],
  },
  {
    title: 'Course Enrollment Platform',
    subtitle: 'AltSchool Africa Capstone',
    summary:
      'A backend API for managing students, administrators, courses, and course enrollments, with authentication, role-based access control, course capacity management, enrollment validation, pagination, filtering, and audit logging.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'JWT', 'Pydantic', 'Pytest'],
    links: [
      { label: 'GitHub', href: 'https://github.com/ojaciper/altschool-capstone-project' },
      { label: 'Swagger', href: 'https://altschool-capstone-project-5ufk.vercel.app/docs' },
    ],
  },
]
