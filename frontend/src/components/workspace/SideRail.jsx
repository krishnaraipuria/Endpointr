// Far-left icon column: the four working sections + the features that are coming soon.
import { Icon } from '../common/Icon'
import { WORKSPACE_SECTIONS as S } from '../../constants/app.constants'

const SECTIONS = [
  [S.collections, 'Collections', 'collections'],
  [S.environments, 'Environments', 'env'],
  [S.history, 'History', 'history'],
  [S.cookies, 'Cookies', 'cookie'],
]
const COMING_SOON = [['Workspaces', 'workspace'], ['API Docs', 'docs'], ['Tests', 'test']]

export default function SideRail({ section, onChange }) {
  return (
    <nav className="flex w-20 shrink-0 flex-col items-center gap-1 border-r border-line bg-panel py-3">
      {SECTIONS.map(([id, label, icon]) => (
        <button key={id} onClick={() => onChange(id)}
          className={`flex w-[72px] flex-col items-center gap-1 rounded-lg py-2 text-[10px] transition ${section === id ? 'bg-panel2 text-ink shadow-[inset_2px_0_0_var(--color-accent)]' : 'text-muted hover:bg-panel2/60 hover:text-ink'}`}>
          <Icon name={icon} className="w-5 h-5" />{label}
        </button>
      ))}
      <div className="my-2 h-px w-8 bg-line" />
      {COMING_SOON.map(([label, icon]) => (
        <div key={label} title={`${label} — coming soon`} className="relative flex w-[72px] cursor-not-allowed flex-col items-center gap-1 rounded-lg py-2 text-[10px] text-muted/50">
          <Icon name={icon} className="w-5 h-5" />{label}
          <span className="absolute -right-0.5 top-0.5 rounded bg-accent/15 px-1 text-[8px] font-bold uppercase text-accent">Soon</span>
        </div>
      ))}
    </nav>
  )
}
