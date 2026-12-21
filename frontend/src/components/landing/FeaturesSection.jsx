import { Icon } from '../common/Icon'
import { FEATURES } from './landing.data'

export default function FeaturesSection() {
  return (
    <section id="features" className="mx-auto grid max-w-6xl scroll-mt-16 gap-6 border-t border-line px-5 py-12 lg:grid-cols-[260px_1fr]">
      <h2 className="text-2xl font-medium tracking-tight">What you can do today</h2>
      <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
        {FEATURES.map(([icon, title, text]) => (
          <div key={title}>
            <dt className="flex items-center gap-2 text-sm font-medium"><Icon name={icon} className="h-4 w-4 text-muted" />{title}</dt>
            <dd className="mt-1 pl-6 text-sm leading-relaxed text-muted">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
