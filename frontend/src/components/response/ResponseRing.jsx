// The circular response-time gauge. A full ring = 2 seconds (or slower).
import { timeTone } from '../../utils/http.utils'

export default function ResponseRing({ ms, size = 132, pending = false }) {
  const radius = 52
  const circumference = 2 * Math.PI * radius
  const idle = pending || ms == null
  const progress = idle ? 0 : Math.min(ms / 2000, 1)
  const tone = idle ? '#334155' : timeTone(ms)
  const value = ms == null ? '—' : ms >= 1000 ? (ms / 1000).toFixed(2) : String(ms)
  const unit = ms == null ? 'time' : ms >= 1000 ? 'sec' : 'ms'

  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg viewBox="0 0 120 120" className={`absolute inset-0 -rotate-90 ${pending ? 'pulse-soft' : ''}`}>
        <circle cx="60" cy="60" r={radius} fill="none" stroke="#1c2330" strokeWidth="9" />
        <circle cx="60" cy="60" r={radius} fill="none" stroke={tone} strokeWidth="9" strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={circumference * (1 - Math.max(progress, pending ? 0.25 : 0.04))}
          style={{ transition: 'stroke-dashoffset .8s cubic-bezier(.2,.8,.2,1), stroke .4s', filter: `drop-shadow(0 0 6px ${tone}66)` }} />
      </svg>
      <div className="text-center leading-none">
        <div className="font-mono text-2xl font-semibold" style={{ color: pending ? '#64748b' : tone }}>{pending ? '···' : value}</div>
        <div className="mt-1 text-[10px] uppercase tracking-widest text-muted">{pending ? 'sending' : unit}</div>
      </div>
    </div>
  )
}
