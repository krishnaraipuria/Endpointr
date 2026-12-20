import { Spinner } from './Spinner'

const VARIANTS = {
  primary: 'grad-bg text-white hover:brightness-110 shadow-lg shadow-blue-900/30',
  accent: 'bg-accent text-white hover:brightness-110',
  ghost: 'bg-panel2 text-ink hover:bg-[#1c2330] border border-line',
  quiet: 'text-muted hover:text-ink hover:bg-panel2',
  danger: 'bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20',
}

export function Button({ variant = 'ghost', className = '', loading, children, ...rest }) {
  return (
    <button {...rest} disabled={rest.disabled || loading}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition disabled:opacity-50 disabled:cursor-not-allowed ${VARIANTS[variant]} ${className}`}>
      {loading && <Spinner />}
      {children}
    </button>
  )
}
