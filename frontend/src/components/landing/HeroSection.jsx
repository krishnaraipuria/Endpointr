import { Link } from 'react-router-dom'
import { Icon } from '../common/Icon'
import { REPO_URL, ROUTES } from '../../constants/app.constants'
import { useAuth } from '../../hooks/useAuth'
import AppPreview from './AppPreview'

export default function HeroSection() {
  const { user } = useAuth()
  return (
    <section className="hero-glow relative overflow-hidden px-5 pb-24 pt-20 text-center">
      <div className="grid-bg absolute inset-0 -z-0" />
      <div className="relative">
        <h1 className="mx-auto max-w-3xl text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl">
          Send requests. Read responses. <span className="grad-text">Know every millisecond.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted">
          Endpointr is an open source API client for building, organising and testing HTTP requests - with collections, environments, cookies and history built in.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link to={user ? ROUTES.dashboard : ROUTES.signup} className="grad-bg inline-flex items-center gap-2 rounded-xl px-6 py-3 font-medium shadow-lg shadow-blue-900/40 hover:brightness-110">
            {user ? 'Open the app' : 'Start for free'} <Icon name="arrow" />
          </Link>
          <a href={REPO_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-line bg-panel px-6 py-3 font-medium hover:bg-panel2">
            <Icon name="github" /> View on GitHub
          </a>
        </div>
        <AppPreview />
      </div>
    </section>
  )
}
