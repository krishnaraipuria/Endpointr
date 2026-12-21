// A decorative demo of the app: types a URL, sends it and shows the response. No real requests.
import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import LatencyRuler from '../response/LatencyRuler'

const REQUESTS = [
  ['GET', 'text-emerald-400', 'List users', true],
  ['POST', 'text-amber-400', 'Create user'],
  ['PUT', 'text-sky-400', 'Update user'],
  ['DEL', 'text-red-400', 'Remove user'],
]

const URL_TEXT = 'https://api.example.com/v1/users?limit=3'

export default function AppPreview() {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, amount: 0.3 })
  const reduce = useReducedMotion()
  const [step, setStep] = useState(0) // characters typed; then sending; then done
  const [run, setRun] = useState(0)
  const sendAt = URL_TEXT.length + 1
  const shown = reduce ? sendAt + 1 : step
  const pending = shown === sendAt
  const done = shown > sendAt

  useEffect(() => {
    if (!seen || step > sendAt) return
    const id = setTimeout(() => setStep(step + 1), step === sendAt ? 900 : step === URL_TEXT.length ? 400 : 35)
    return () => clearTimeout(id)
  }, [seen, step, run, sendAt])

  const rx = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 })
  const ry = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 })
  const tilt = (e) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    rx.set(((e.clientY - r.top) / r.height - 0.5) * -4)
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 4)
  }
  const replay = () => { setStep(URL_TEXT.length + 1); setRun(run + 1) }

  return (
    <motion.div ref={ref} className="relative mt-10" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.9 }} style={{ perspective: 1200 }}>
      <div className="float">
      <motion.div onPointerMove={tilt} onPointerLeave={() => { rx.set(0); ry.set(0) }} style={{ rotateX: rx, rotateY: ry }} className="overflow-hidden rounded-xl border border-line bg-panel shadow-2xl shadow-black/50 transition-colors hover:border-accent/40">
        <div className="flex items-center gap-1.5 border-b border-line bg-panel2 px-4 py-2.5">
          <span className="text-xs text-muted">My Workspace / Users API</span>
        </div>
        <div className="grid md:grid-cols-[190px_1fr]">
          <div className="hidden border-r border-line p-3 text-sm md:block">
            <div className="mb-2 text-xs text-muted">Collections</div>
            <div className="space-y-1 font-mono text-[13px]">
              <div className="text-muted">Users API</div>
              {REQUESTS.map(([method, color, name, selected]) => (
                <div key={name} className={`px-2 py-1 ${selected ? 'rounded bg-panel2' : ''}`}><b className={color}>{method}</b> {name}</div>
              ))}
            </div>
          </div>
          <div className="p-4 text-left">
            <div className="flex gap-2">
              <div className="flex flex-1 items-center overflow-hidden rounded-lg border border-line bg-bg font-mono text-sm">
                <span className="border-r border-line px-3 py-2 font-semibold text-emerald-400">GET</span>
                <span className="truncate px-3 text-muted">{URL_TEXT.slice(0, shown)}{shown < sendAt && <span className="animate-pulse text-accent">|</span>}</span>
              </div>
              <button type="button" onClick={replay} aria-label="Replay demo request" className="btn-fx grid min-w-20 place-items-center rounded-lg bg-accent px-5 text-sm font-semibold text-panel">{pending ? <span className="spin h-4 w-4 rounded-full border-2 border-panel border-t-transparent" /> : 'Send'}</button>
            </div>
            <div className="mt-3 rounded-lg border border-line bg-bg p-4">
              <motion.div initial={false} animate={{ opacity: done ? 1 : 0, y: done ? 0 : 10 }}>
                <div className="mb-2 flex gap-4 text-xs"><span className="font-medium text-emerald-400">200 OK</span><span className="text-muted">1.21 KB</span></div>
                <pre className="overflow-x-auto font-mono text-[12.5px] leading-6 text-muted"><span className="tok-key">{'{'}</span>{'\n  '}<span className="tok-key">"users"</span>: [{'\n    { '}<span className="tok-key">"id"</span>: <span className="tok-num">1</span>, <span className="tok-key">"name"</span>: <span className="tok-str">"Ada Lovelace"</span> {'}'},{'\n    { '}<span className="tok-key">"id"</span>: <span className="tok-num">2</span>, <span className="tok-key">"name"</span>: <span className="tok-str">"Alan Turing"</span> {'}'}{'\n  ],\n  '}<span className="tok-key">"total"</span>: <span className="tok-num">2</span>{'\n'}<span className="tok-key">{'}'}</span></pre>
              </motion.div>
              <div className="mt-3 border-t border-line pt-3"><LatencyRuler ms={done ? 184 : undefined} pending={pending} /></div>
            </div>
          </div>
        </div>
      </motion.div>
      </div>
    </motion.div>
  )
}
