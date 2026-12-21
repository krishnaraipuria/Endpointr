// Only lets logged-in users through; everyone else goes to /login.
import { Navigate, useLocation } from 'react-router-dom'
import { Spinner } from '../components/common/Spinner'
import { ROUTES } from '../constants/app.constants'
import { useAuth } from '../hooks/useAuth'

export default function ProtectedRoute({ children }) {
  const { user, booting } = useAuth()
  const location = useLocation()
  if (booting) return <div className="grid h-full place-items-center bg-bg text-muted"><Spinner className="w-7 h-7" /></div>
  return user ? children : <Navigate to={ROUTES.login} replace state={{ from: location }} />
}
