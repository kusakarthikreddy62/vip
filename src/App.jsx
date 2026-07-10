import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext.jsx'
import { homeForRole } from './data/navConfig.js'
import DashboardLayout from './components/layout/DashboardLayout.jsx'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Students from './pages/Students.jsx'
import Admissions from './pages/Admissions.jsx'
import Fees from './pages/Fees.jsx'
import Attendance from './pages/Attendance.jsx'
import Staff from './pages/Staff.jsx'
import Academics from './pages/Academics.jsx'
import Communication from './pages/Communication.jsx'
import Reports from './pages/Reports.jsx'
import Settings from './pages/Settings.jsx'
import StudentPortal from './pages/StudentPortal.jsx'
import ParentPortal from './pages/ParentPortal.jsx'

function Protected({ children }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return children
}

export default function App() {
  const { user } = useAuth()

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to={homeForRole[user.role]} replace /> : <Login />} />

      <Route
        element={
          <Protected>
            <DashboardLayout />
          </Protected>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/students" element={<Students />} />
        <Route path="/admissions" element={<Admissions />} />
        <Route path="/fees" element={<Fees />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/staff" element={<Staff />} />
        <Route path="/academics" element={<Academics />} />
        <Route path="/communication" element={<Communication />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/student-portal" element={<StudentPortal />} />
        <Route path="/parent-portal" element={<ParentPortal />} />
      </Route>

      <Route path="/" element={<Navigate to={user ? homeForRole[user.role] : '/login'} replace />} />
      <Route path="*" element={<Navigate to={user ? homeForRole[user.role] : '/login'} replace />} />
    </Routes>
  )
}
