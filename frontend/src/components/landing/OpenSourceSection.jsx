import { Icon } from '../common/Icon'
import { Item, Section, Stagger } from '../motion/Motion'
import { REPO_URL } from '../../constants/app.constants'

export default function OpenSourceSection() {
  return (
    <Section id="open-source" title="Open source">
      <Stagger gap={0.15} className="cta-panel -m-4 rounded-2xl p-4">
          <Item as="p" className="max-w-xl text-sm text-muted">Read the code, file an issue, send a pull request. Endpointr is built in the open with Node.js, Express, MongoDB, React and Tailwind CSS.</Item>
          <Item className="mt-4 flex flex-wrap gap-3">
            <a href={REPO_URL} target="_blank" rel="noreferrer" className="btn-fx inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2 text-sm font-medium text-bg hover:bg-white"><Icon name="star" /> Star on GitHub</a>
            <a href={`${REPO_URL}/issues`} target="_blank" rel="noreferrer" className="btn-fx rounded-lg border border-line px-4 py-2 text-sm font-medium hover:bg-panel2">Report an issue</a>
          </Item>
      </Stagger>
    </Section>
  )
}
