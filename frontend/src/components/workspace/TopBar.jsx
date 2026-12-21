import { Link } from 'react-router-dom'
import { Button } from '../common/Button'
import { Icon } from '../common/Icon'
import { Logo } from '../common/Logo'
import { Menu } from '../common/Menu'
import { REPO_URL, ROUTES } from '../../constants/app.constants'
import { useAuth } from '../../hooks/useAuth'
import { getInitials } from '../../utils/format.utils'
import EnvironmentSelect from './EnvironmentSelect'

export default function TopBar({ onNewRequest, onImport }) {
  const { user, logout } = useAuth()
  const displayName = user?.fullname || user?.username
  return (
    <header className="flex h-11 shrink-0 items-center justify-between border-b border-line bg-panel px-3">
      <div className="flex items-center gap-4">
        <Link to={ROUTES.home} title="Home"><Logo size={24} className="text-sm" /></Link>
        <span className="hidden items-center gap-2 rounded-lg bg-bg px-2.5 py-1 text-sm text-muted sm:flex"><Icon name="user" className="w-3.5 h-3.5" />My Workspace</span>
      </div>
      <div className="flex items-center gap-2">
        <EnvironmentSelect />
        <Button className="!py-1.5" onClick={onNewRequest}><Icon name="plus" />New</Button>
        <Button className="!py-1.5" onClick={onImport}><Icon name="import" />Import</Button>
        <a href={REPO_URL} target="_blank" rel="noreferrer" title="GitHub" className="rounded-lg p-2 text-muted hover:bg-panel2 hover:text-ink"><Icon name="github" className="w-4 h-4" /></a>
        <Menu
          trigger={<span className="grid h-7 w-7 place-items-center rounded-full border border-line bg-panel2 text-[11px] font-medium">{getInitials(displayName)}</span>}
          items={[
            { label: displayName, icon: 'user', onClick: () => {} },
            { label: 'Sign out', icon: 'logout', onClick: logout },
          ]} />
      </div>
    </header>
  )
}
