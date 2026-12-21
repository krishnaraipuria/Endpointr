import { Icon } from '../common/Icon'
import { methodColor, methodShort } from '../../utils/http.utils'

export default function RequestTabsBar({ tabs, activeId, onSelect, onClose, onAdd }) {
  return (
    <div className="flex shrink-0 items-end overflow-x-auto border-b border-line bg-panel">
      {tabs.map((tab) => (
        <div key={tab.id} onClick={() => onSelect(tab.id)}
          className={`group flex max-w-52 min-w-32 cursor-pointer items-center gap-2 border-r border-line px-3 py-1.5 text-[13px] ${tab.id === activeId ? 'bg-bg shadow-[inset_0_-2px_0_var(--color-accent)]' : 'text-muted hover:bg-panel2/60'}`}>
          <span className={`text-[10px] font-mono font-semibold ${methodColor(tab.method)}`}>{methodShort(tab.method)}</span>
          <span className="min-w-0 flex-1 truncate">{tab.name}</span>
          {tab.dirty && <i className="h-2 w-2 rounded-full bg-accent group-hover:hidden" />}
          <button onClick={(e) => { e.stopPropagation(); onClose(tab.id) }}
            className={`text-muted hover:text-ink ${tab.dirty ? 'hidden group-hover:block' : 'opacity-0 group-hover:opacity-100'}`}><Icon name="x" className="w-3.5 h-3.5" /></button>
        </div>
      ))}
      <button onClick={onAdd} className="px-3 py-1.5 text-muted hover:text-ink" title="New request"><Icon name="plus" /></button>
    </div>
  )
}
