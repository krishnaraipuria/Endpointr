import { Link } from 'react-router-dom'
import { Icon } from '../common/Icon'
import { REPO_URL, ROUTES } from '../../constants/app.constants'
import { useAuth } from '../../hooks/useAuth'
import AppPreview from './AppPreview'

export default function HeroSection() {
  const { user } = useAuth()
  return (
    <section className="mx-auto max-w-6xl px-5 pb-16 pt-14">
      <div>
        <h1 className="max-w-3xl text-4xl font-medium leading-[1.1] tracking-tight sm:text-5xl">
          Send HTTP requests and see exactly how long each one takes
        </h1>
        <p className="mt-4 max-w-xl text-base text-muted">
          Endpointr is an open source API client for building, organising and testing HTTP requests, with collections, environments, cookies and history built in.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link to={user ? ROUTES.dashboard : ROUTES.signup} className="inline-flex items-center rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-panel hover:brightness-110">
            {user ? 'Open the app' : 'Start for free'}
          </Link>
          <a href={REPO_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 text-sm font-medium hover:bg-panel2">
            <Icon name="github" /> View on GitHub
          </a>
        </div>
        <AppPreview />
      </div>
    </section>
  )
}
