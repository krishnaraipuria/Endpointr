import { ICON_PATHS } from './icon.paths'

export function Icon({ name, className = 'w-4 h-4', strokeWidth = 1.8 }) {
  const filled = name === 'github'
  return (
    <svg viewBox="0 0 24 24" className={className} fill={filled ? 'currentColor' : 'none'} stroke={filled ? 'none' : 'currentColor'}
      strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICON_PATHS[name]} />
    </svg>
  )
}
