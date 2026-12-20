// A static, decorative mock of the app shown in the hero. Nothing here is interactive.
import ResponseRing from '../response/ResponseRing'

const REQUESTS = [
  ['GET', 'text-emerald-400', 'List users', true],
  ['POST', 'text-amber-400', 'Create user'],
  ['PUT', 'text-sky-400', 'Update user'],
  ['DEL', 'text-red-400', 'Remove user'],
]

export default function AppPreview() {
  return (
    <div className="relative mx-auto mt-14 max-w-5xl fade-up">
      <div className="absolute -inset-x-6 -inset-y-4 -z-10 rounded-[2rem] bg-gradient-to-r from-blue-600/20 via-cyan-500/10 to-orange-500/20 blur-2xl" />
      <div className="overflow-hidden rounded-2xl border border-line bg-panel shadow-2xl shadow-black/50">
        <div className="flex items-center gap-1.5 border-b border-line bg-panel2 px-4 py-2.5">
          <i className="h-2.5 w-2.5 rounded-full bg-red-500/70" /><i className="h-2.5 w-2.5 rounded-full bg-amber-500/70" /><i className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
          <span className="ml-3 text-xs text-muted">My Workspace · Users API</span>
        </div>
        <div className="grid md:grid-cols-[190px_1fr]">
          <div className="hidden border-r border-line p-3 text-sm md:block">
            <div className="mb-2 text-xs uppercase tracking-wider text-muted">Collections</div>
            <div className="space-y-1 font-mono text-[13px]">
              <div className="text-muted">▾ Users API</div>
              {REQUESTS.map(([method, color, name, selected]) => (
                <div key={name} className={`px-2 py-1 ${selected ? 'rounded bg-white/5' : ''}`}><b className={color}>{method}</b> {name}</div>
              ))}
            </div>
          </div>
          <div className="p-4 text-left">
            <div className="flex gap-2">
              <div className="flex flex-1 items-center overflow-hidden rounded-lg border border-line bg-bg font-mono text-sm">
                <span className="border-r border-line px-3 py-2 font-semibold text-emerald-400">GET</span>
                <span className="truncate px-3 text-muted">https://api.example.com/v1/users?limit=3</span>
              </div>
              <span className="grid place-items-center rounded-lg bg-accent px-5 text-sm font-medium">Send</span>
            </div>
            <div className="mt-4 grid gap-4 rounded-xl border border-line bg-bg p-4 sm:grid-cols-[1fr_auto]">
              <div>
                <div className="mb-2 flex gap-4 text-xs"><span className="font-medium text-emerald-400">200 OK</span><span className="text-muted">1.21 KB</span></div>
                <pre className="font-mono text-[12.5px] leading-6 text-muted"><span className="tok-key">{'{'}</span>{'\n  '}<span className="tok-key">"users"</span>: [{'\n    { '}<span className="tok-key">"id"</span>: <span className="tok-num">1</span>, <span className="tok-key">"name"</span>: <span className="tok-str">"Ada Lovelace"</span> {'}'},{'\n    { '}<span className="tok-key">"id"</span>: <span className="tok-num">2</span>, <span className="tok-key">"name"</span>: <span className="tok-str">"Alan Turing"</span> {'}'}{'\n  ],\n  '}<span className="tok-key">"total"</span>: <span className="tok-num">2</span>{'\n'}<span className="tok-key">{'}'}</span></pre>
              </div>
              <div className="grid place-items-center"><ResponseRing ms={184} size={120} /></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
