import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

// Role-based route guard.
// PHASE 1: enforcement is OFF so the screens can be previewed without a
// backend. Phase 2 removes PREVIEW_BYPASS. It is also forced off in
// production builds so it can never ship enabled.
const PREVIEW_BYPASS = import.meta.env.DEV

export default function ProtectedRoute({ allow }) {
  const { isAuthenticated, role } = useAuth()
  const location = useLocation()

  if (PREVIEW_BYPASS) return <Outlet />

  if (!isAuthenticated) return <Navigate to="/login" replace state={{ from: location }} />
  if (allow && !allow.includes(role)) return <Navigate to="/" replace />
  return <Outlet />
}
