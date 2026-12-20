export default function StatusBar({ online, onOpenCookies }) {
  return (
    <footer className="flex h-7 shrink-0 items-center justify-between border-t border-line bg-panel px-3 text-xs text-muted">
      <span className="flex items-center gap-2"><i className={`h-2 w-2 rounded-full ${online ? 'bg-emerald-400' : 'bg-red-500'}`} />{online ? 'Online' : 'Server offline'}</span>
      <button onClick={onOpenCookies} className="hover:text-ink">Cookies</button>
    </footer>
  )
}
