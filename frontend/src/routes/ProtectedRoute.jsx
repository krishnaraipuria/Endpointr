// Only lets logged-in users through; everyone else goes to /login.
import { Navigate } from 'react-router-dom'
import { Spinner } from '../components/common/Spinner'
import { ROUTES } from '../constants/app.constants'
import { useAuth } from '../hooks/useAuth'

export default function ProtectedRoute({ children }) {
  const { user, booting } = useAuth()
  if (booting) return <div className="grid h-full place-items-center bg-bg text-muted"><Spinner className="w-7 h-7" /></div>
  return user ? children : <Navigate to={ROUTES.login} replace />
}
