import {
  LayoutDashboard, Users, UserPlus, Wallet, CalendarCheck, Briefcase,
  BookOpen, MessageSquare, FileBarChart, Settings, GraduationCap, Home
} from 'lucide-react'

// Each item: { to, label, icon, roles: [] }  roles = who can see it in sidebar
export const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['Super Admin', 'Admin', 'Teacher', 'Counselor', 'Accountant'] },
  { to: '/students', label: 'Student Management', icon: Users, roles: ['Super Admin', 'Admin', 'Teacher', 'Counselor'] },
  { to: '/admissions', label: 'Admission Module', icon: UserPlus, roles: ['Super Admin', 'Admin', 'Counselor'] },
  { to: '/fees', label: 'Fee Management', icon: Wallet, roles: ['Super Admin', 'Admin', 'Accountant'] },
  { to: '/attendance', label: 'Attendance', icon: CalendarCheck, roles: ['Super Admin', 'Admin', 'Teacher'] },
  { to: '/staff', label: 'Staff Management', icon: Briefcase, roles: ['Super Admin', 'Admin'] },
  { to: '/academics', label: 'Academics', icon: BookOpen, roles: ['Super Admin', 'Admin', 'Teacher'] },
  { to: '/communication', label: 'Communication', icon: MessageSquare, roles: ['Super Admin', 'Admin', 'Counselor'] },
  { to: '/reports', label: 'Reports', icon: FileBarChart, roles: ['Super Admin', 'Admin', 'Accountant'] },
  { to: '/settings', label: 'Settings', icon: Settings, roles: ['Super Admin', 'Admin'] },
  { to: '/student-portal', label: 'My Portal', icon: GraduationCap, roles: ['Student'] },
  { to: '/parent-portal', label: 'Parent Portal', icon: Home, roles: ['Parent'] }
]

export const homeForRole = {
  'Super Admin': '/dashboard',
  Admin: '/dashboard',
  Teacher: '/dashboard',
  Counselor: '/dashboard',
  Accountant: '/dashboard',
  Student: '/student-portal',
  Parent: '/parent-portal'
}
