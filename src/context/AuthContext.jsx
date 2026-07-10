import { createContext, useContext, useState } from 'react'
import { staff } from '../data/mockData.js'

// NOTE: This is a MOCK auth layer for frontend demo purposes.
// In production, replace `login()` with a call to your Express API, e.g.:
//   POST /api/auth/login  { email, password }  -> { token, user }
// Store the JWT and attach it as `Authorization: Bearer <token>` on all
// subsequent requests. Role-based route guards below mirror what your
// backend RBAC middleware should also enforce server-side.

const AuthContext = createContext(null)

export const ROLES = [
  'Super Admin',
  'Admin',
  'Teacher',
  'Counselor',
  'Accountant',
  'Student',
  'Parent'
]

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  const login = ({ role, name }) => {
    const matched = staff.find((s) => s.role === role)
    setUser({
      name: name || matched?.name || `${role} User`,
      role,
      avatarColor: matched?.avatarColor || '#1e3a8a',
      email: matched?.email || `${role.toLowerCase().replace(' ', '.')}@vipetechno.edu`
    })
  }

  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
