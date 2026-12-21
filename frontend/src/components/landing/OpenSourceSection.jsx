import { Icon } from '../common/Icon'
import { REPO_URL } from '../../constants/app.constants'

export default function OpenSourceSection() {
  return (
    <section id="open-source" className="mx-auto grid max-w-6xl scroll-mt-16 gap-6 border-t border-line px-5 py-12 lg:grid-cols-[260px_1fr]">
      <h2 className="text-2xl font-medium tracking-tight">Open source</h2>
      <div>
          <p className="max-w-xl text-sm text-muted">Read the code, file an issue, send a pull request. Endpointr is built in the open with Node.js, Express, MongoDB, React and Tailwind CSS.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href={REPO_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2 text-sm font-medium text-bg hover:bg-white"><Icon name="star" /> Star on GitHub</a>
            <a href={`${REPO_URL}/issues`} target="_blank" rel="noreferrer" className="rounded-lg border border-line px-4 py-2 text-sm font-medium hover:bg-panel2">Report an issue</a>
          </div>
      </div>
    </section>
  )
}
