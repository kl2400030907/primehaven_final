import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { ROLES } from '../utils/helpers'

export function RequireAuth({ children }) {
  const { isAuthenticated, loading } = useAuth()
  const location = useLocation()
  if (loading) return null
  if (!isAuthenticated) return <Navigate to="/login" state={{ from: location }} replace />
  return children
}

export function RequireRole({ roles, children }) {
  const { isAuthenticated, role, loading } = useAuth()
  const location = useLocation()
  if (loading) return null
  if (!isAuthenticated) return <Navigate to="/login" state={{ from: location }} replace />
  if (!roles.includes(role)) {
    const home =
      role === ROLES.ADMIN ? '/admin' : role === ROLES.AGENT ? '/agent' : '/client'
    return <Navigate to={home} replace />
  }
  return children
}

export function RedirectIfAuthed({ children }) {
  const { isAuthenticated, role, loading } = useAuth()
  if (loading) return null
  if (isAuthenticated) {
    const home =
      role === ROLES.ADMIN ? '/admin' : role === ROLES.AGENT ? '/agent' : '/client'
    return <Navigate to={home} replace />
  }
  return children
}
