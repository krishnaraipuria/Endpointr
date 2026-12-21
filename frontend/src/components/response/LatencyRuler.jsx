// Response time on a 0 to 2 s scale (longer times fill it), ticked at the colour thresholds.
import { timeTone } from '../../utils/http.utils'

export default function LatencyRuler({ ms, pending = false }) {
  const idle = pending || ms == null
  const value = pending ? 'Sending' : ms == null ? 'No timing' : ms >= 1000 ? `${(ms / 1000).toFixed(2)} s` : `${ms} ms`

  return (
    <div className="flex items-center gap-3 font-mono text-[11px] text-muted">
      <span className="w-20 shrink-0 text-[13px] font-medium tabular-nums" style={{ color: idle ? undefined : timeTone(ms) }}>{value}</span>
      <div className="relative h-5 min-w-0 flex-1" aria-hidden="true">
        <div className="absolute inset-x-0 top-1 h-1 bg-panel2">
          <div className="h-full origin-left transition-transform duration-500" style={{ transform: `scaleX(${idle ? 0 : Math.min(ms / 2000, 1)})`, background: idle ? undefined : timeTone(ms) }} />
        </div>
        {[[15, '300 ms'], [50, '1 s'], [100, '2 s']].map(([at, label]) => (
          <span key={label} className="absolute top-0 h-3 border-l border-muted/50" style={{ left: `${at}%` }}>
            <span className={`absolute top-2 whitespace-nowrap text-[9px] ${at === 100 ? 'right-0' : '-translate-x-1/2'}`}>{label}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
