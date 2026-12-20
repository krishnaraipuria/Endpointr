import { Icon } from '../common/Icon'
import { REPO_URL } from '../../constants/app.constants'

export default function OpenSourceSection() {
  return (
    <section id="open-source" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
      <div className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-panel to-panel2 p-8 text-center sm:p-14">
        <div className="hero-glow absolute inset-0 opacity-60" />
        <div className="relative">
          <Icon name="github" className="mx-auto h-10 w-10" />
          <h2 className="mt-4 text-3xl font-bold tracking-tight">Open source, from day one</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">Read the code, file an issue, send a pull request. Endpointr is built in the open with Node.js, Express, MongoDB, React and Tailwind CSS.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href={REPO_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 font-medium text-black hover:bg-slate-200"><Icon name="star" /> Star on GitHub</a>
            <a href={`${REPO_URL}/issues`} target="_blank" rel="noreferrer" className="rounded-xl border border-line px-5 py-2.5 font-medium hover:bg-white/5">Report an issue</a>
          </div>
        </div>
      </div>
    </section>
  )
}
