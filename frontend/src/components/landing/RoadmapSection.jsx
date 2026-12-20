import { Icon } from '../common/Icon'
import { UPCOMING } from './landing.data'

export default function RoadmapSection() {
  return (
    <section id="roadmap" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-10">
      <p className="text-sm font-medium text-accent">On the roadmap</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight">Coming soon</h2>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {UPCOMING.map(([icon, title, text]) => (
          <div key={title} className="relative overflow-hidden rounded-2xl border border-dashed border-line bg-panel/50 p-5">
            <span className="absolute right-4 top-4 rounded-full bg-accent/10 px-2.5 py-0.5 text-[11px] font-medium text-accent ring-1 ring-accent/30">Soon</span>
            <div className="mb-4 grid h-10 w-10 place-items-center rounded-xl bg-white/5 text-muted"><Icon name={icon} className="w-5 h-5" /></div>
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
