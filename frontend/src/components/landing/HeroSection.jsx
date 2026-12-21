import { Link } from 'react-router-dom'
import { Icon } from '../common/Icon'
import { REPO_URL, ROUTES } from '../../constants/app.constants'
import { useAuth } from '../../hooks/useAuth'
import { Item, Stagger, Words } from '../motion/Motion'
import AppPreview from './AppPreview'

export default function HeroSection() {
  const { user } = useAuth()
  return (
    <section className="mx-auto max-w-6xl px-5 pb-16 pt-14">
      <div>
        <Words as="h1" inView={false} delay={0.15} gradientFrom={7} text="Send HTTP requests and see exactly how long each one takes" className="max-w-3xl text-4xl font-medium leading-[1.1] tracking-tight sm:text-5xl" />
        <Stagger inView={false} delay={0.6} gap={0.15}>
        <Item as="p" className="mt-4 max-w-xl text-base text-muted">
          Endpointr is an open source API client for building, organising and testing HTTP requests, with collections, environments, cookies and history built in.
        </Item>
        <Item className="mt-6 flex flex-wrap items-center gap-3">
          <Link to={user ? ROUTES.dashboard : ROUTES.signup} className="btn-fx inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-panel hover:brightness-110">
            {user ? 'Open the app' : 'Start for free'} <span className="arrow" aria-hidden="true">→</span>
          </Link>
          <a href={REPO_URL} target="_blank" rel="noreferrer" className="btn-fx inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 text-sm font-medium hover:bg-panel2">
            <Icon name="github" /> View on GitHub
          </a>
        </Item>
        </Stagger>
        <AppPreview />
      </div>
    </section>
  )
}
