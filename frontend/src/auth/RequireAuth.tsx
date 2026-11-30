import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from './useAuth'

/** Protects child routes: signed-out students go to /welcome and come back after sign-in. */
export function RequireAuth() {
  const { user } = useAuth()
  const location = useLocation()
  if (!user) return <Navigate to="/welcome" replace state={{ from: location.pathname }} />
  return <Outlet />
}
