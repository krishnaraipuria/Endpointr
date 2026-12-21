// "..." dropdown. items = [{ label, icon, onClick, danger }]
import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icon'

export function Menu({ items, align = 'right', trigger }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const onOutside = (e) => !ref.current?.contains(e.target) && setOpen(false)
    document.addEventListener('mousedown', onOutside)
    return () => document.removeEventListener('mousedown', onOutside)
  }, [open])

  return (
    <span ref={ref} className="relative inline-block" onClick={(e) => e.stopPropagation()}>
      <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="rounded p-1 text-muted hover:text-ink hover:bg-white/5">
        {trigger || <Icon name="dots" />}
      </button>
      {open && (
        <div className={`absolute z-40 mt-1 min-w-44 overflow-hidden rounded-lg border border-line bg-panel2 py-1 shadow-2xl ${align === 'right' ? 'right-0' : 'left-0'}`}>
          {items.filter(Boolean).map((item) => (
            <button key={item.label} onClick={() => { setOpen(false); item.onClick() }}
              className={`flex w-full items-center gap-2 px-3 py-1.5 text-left text-sm hover:bg-white/5 ${item.danger ? 'text-red-400' : ''}`}>
              {item.icon && <Icon name={item.icon} className="w-3.5 h-3.5" />}{item.label}
            </button>
          ))}
        </div>
      )}
    </span>
  )
}
