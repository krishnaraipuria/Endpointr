import { useEffect } from 'react'
import { Icon } from './Icon'

export function Modal({ title, onClose, children, width = 'max-w-md' }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`fade-up w-full ${width} rounded-2xl border border-line bg-panel shadow-2xl`}>
        <div className="flex items-center justify-between px-4 pt-3 pb-1">
          <h3 className="font-semibold">{title}</h3>
          <button onClick={onClose} aria-label="Close" className="rounded p-1 text-muted hover:text-ink hover:bg-panel2"><Icon name="x" /></button>
        </div>
        <div className="px-4 pb-4 pt-2">{children}</div>
      </div>
    </div>
  )
}
