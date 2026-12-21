import { Icon } from '../common/Icon'
import { Card, Section, Stagger } from '../motion/Motion'
import { PRIMARY_FEATURES, SUPPORTING_FEATURES } from './landing.data'

export default function FeaturesSection() {
  return (
    <Section id="features" title="A clearer way to work with APIs">
      <div className="min-w-0">
        <p className="mb-6 max-w-2xl text-sm leading-relaxed text-muted">
          Spend less time rebuilding requests and more time understanding how your API behaves.
        </p>
        <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.16em] text-muted">Core workflow</p>
        <Stagger as="dl" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PRIMARY_FEATURES.map(([icon, title, text]) => (
            <Card key={title} icon={<Icon name={icon} className="h-4 w-4 text-accent" />} title={title} text={text} />
          ))}
        </Stagger>
        <div className="mt-8 border-t border-line/70 pt-5">
          <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.16em] text-muted">Made for the details in between</p>
          <Stagger as="dl" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SUPPORTING_FEATURES.map(([icon, title, text]) => (
              <Card key={title} icon={<Icon name={icon} className="h-4 w-4 text-muted" />} title={title} text={text} />
            ))}
          </Stagger>
        </div>
      </div>
    </Section>
  )
}
