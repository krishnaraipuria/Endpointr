import { Icon } from '../common/Icon'
import { Logo } from '../common/Logo'
import { Item, Stagger } from '../motion/Motion'
import { AUTHOR_URL } from '../../constants/app.constants'

export default function LandingFooter() {
  return (
    <footer className="border-t border-line">
      <Stagger className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted sm:flex-row">
        <Item><Logo size={22} /></Item>
        <Item as="p" className="text-center">Endpointr is free, open source and MIT licensed.</Item>
        <Item>
        <a href={AUTHOR_URL} target="_blank" rel="noreferrer" className="nav-link inline-flex items-center gap-2 hover:text-ink">
          <Icon name="github" className="w-4 h-4" /> Made by Krishna Raipuria
        </a>
        </Item>
      </Stagger>
    </footer>
  )
}
