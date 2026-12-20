import { Link } from 'react-router-dom'
import { Icon } from '../common/Icon'
import { Logo } from '../common/Logo'
import { REPO_URL, ROUTES } from '../../constants/app.constants'
import { useAuth } from '../../hooks/useAuth'

export default function LandingNavbar() {
  const { user } = useAuth()
  return (
    <header className="sticky top-0 z-30 border-b border-white/5 bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo size={30} />
        <nav className="hidden items-center gap-7 text-sm text-muted md:flex">
          <a href="#features" className="hover:text-ink">Features</a>
          <a href="#roadmap" className="hover:text-ink">Coming soon</a>
          <a href="#open-source" className="hover:text-ink">Open source</a>
        </nav>
        <div className="flex items-center gap-2">
          <a href={REPO_URL} target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-lg border border-line px-3 py-1.5 text-sm text-muted hover:text-ink sm:inline-flex">
            <Icon name="github" className="w-4 h-4" /> GitHub
          </a>
          {user ? (
            <Link to={ROUTES.dashboard} className="grad-bg rounded-lg px-4 py-1.5 text-sm font-medium">Open app</Link>
          ) : (
            <>
              <Link to={ROUTES.login} className="rounded-lg px-3 py-1.5 text-sm text-muted hover:text-ink">Sign in</Link>
              <Link to={ROUTES.signup} className="grad-bg rounded-lg px-4 py-1.5 text-sm font-medium">Get started</Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
