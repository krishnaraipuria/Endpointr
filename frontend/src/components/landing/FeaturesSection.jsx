import { Icon } from '../common/Icon'
import { FEATURES } from './landing.data'

export default function FeaturesSection() {
  return (
    <section id="features" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
      <p className="text-sm font-medium text-brand2">Available today</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight">Everything you need to work with an API</h2>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map(([icon, title, text]) => (
          <div key={title} className="group rounded-2xl border border-line bg-panel p-5 transition hover:border-brand/50 hover:bg-panel2">
            <div className="mb-4 grid h-10 w-10 place-items-center rounded-xl bg-brand/10 text-brand2 ring-1 ring-brand/20"><Icon name={icon} className="w-5 h-5" /></div>
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
