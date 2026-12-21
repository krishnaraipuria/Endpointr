import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { Icon } from '../common/Icon'
import { Logo } from '../common/Logo'
import { REPO_URL, ROUTES } from '../../constants/app.constants'
import { useAuth } from '../../hooks/useAuth'

export default function LandingNavbar() {
  const { user } = useAuth()
  const [open, setOpen] = useState(false)
  const links = [['#features', 'Features'], ['#roadmap', 'Coming soon'], ['#open-source', 'Open source']]
  return (
    <motion.header initial={{ y: -56, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="sticky top-0 z-30 border-b border-line bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
        <Logo size={30} />
        <nav className="hidden items-center gap-7 text-sm text-muted md:flex">
          {links.map(([href, label], i) => (
            <motion.a key={href} href={href} className="nav-link hover:text-ink" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.08 }}>{label}</motion.a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={REPO_URL} target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-lg border border-line px-3 py-1.5 text-sm text-muted transition hover:border-muted/50 hover:text-ink sm:inline-flex">
            <Icon name="github" className="w-4 h-4" /> GitHub
          </a>
          {user ? (
            <Link to={ROUTES.dashboard} className="btn-fx rounded-lg bg-ink px-3 py-1.5 text-sm font-medium text-bg">Open app</Link>
          ) : (
            <>
              <Link to={ROUTES.login} className="rounded-lg px-3 py-1.5 text-sm text-muted hover:text-ink">Sign in</Link>
              <Link to={ROUTES.signup} className="btn-fx rounded-lg bg-ink px-3 py-1.5 text-sm font-medium text-bg">Get started</Link>
            </>
          )}
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu" className="grid h-8 w-8 place-content-center gap-1.5 rounded-lg border border-line md:hidden">
            <span className={`h-px w-4 bg-ink transition ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
            <span className={`h-px w-4 bg-ink transition ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="absolute inset-x-0 top-full border-b border-line bg-bg px-5 py-3 md:hidden">
            {links.map(([href, label], i) => (
              <motion.a key={href} href={href} onClick={() => setOpen(false)} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }} className="block py-2 text-sm text-muted hover:text-ink">{label}</motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
