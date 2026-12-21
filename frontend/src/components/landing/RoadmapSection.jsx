import { Icon } from '../common/Icon'
import { Card, Section, Stagger } from '../motion/Motion'
import { UPCOMING } from './landing.data'

export default function RoadmapSection() {
  return (
    <Section id="roadmap" title="Coming soon">
      <div>
        <Stagger as="dl" className="grid gap-x-8 gap-y-6 ">
          {UPCOMING.map(([icon, title, text]) => (
            <Card key={title} icon={<Icon name={icon} className="h-4 w-4 text-muted" />} title={title} text={text} />
          ))}
        </Stagger>
      </div>
    </Section>
  )
}
