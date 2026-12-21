import { useEffect, useRef } from 'react'
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { EASE, container, item, glow } from './variants'

const view = { once: true, amount: 0.2 }

export const Stagger = ({ as = 'div', inView = true, delay, gap, children, ...rest }) => {
  const Tag = motion[as]
  const trigger = inView ? { whileInView: 'show', viewport: view } : { animate: 'show' }
  return <Tag initial="hidden" variants={container(delay, gap)} {...trigger} {...rest}>{children}</Tag>
}

export const Item = ({ as = 'div', children, ...rest }) => {
  const Tag = motion[as]
  return <Tag variants={item} {...rest}>{children}</Tag>
}

export const Words = ({ as = 'h2', text, gradientFrom = Infinity, ...rest }) => (
  <Stagger as={as} gap={0.055} aria-label={text} {...rest}>
    {text.split(' ').map((word, i) => (
      <span key={i} aria-hidden="true">
        <motion.span variants={item} className={`inline-block ${i >= gradientFrom ? 'gradient-text' : ''}`}>{word}</motion.span>{' '}
      </span>
    ))}
  </Stagger>
)

export function Section({ id, title, children }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [18, -18])
  return (
    <section ref={ref} id={id} className="relative mx-auto grid max-w-6xl scroll-mt-16 gap-6 px-5 py-12 lg:grid-cols-[260px_1fr]">
      <motion.span aria-hidden="true" className="divider" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease: EASE }} />
      <motion.div style={{ y }}><Words text={title} className="text-2xl font-medium tracking-tight" /></motion.div>
      {children}
    </section>
  )
}

export function Card({ icon, title, text }) {
  return (
    <Item className="h-full">
      <div onPointerMove={glow} className="glow-card -m-3 h-[calc(100%+1.5rem)] p-3">
        <dt className="flex items-center gap-2 text-sm font-medium"><span className="card-icon">{icon}</span>{title}</dt>
        <dd className="mt-1 pl-6 text-sm leading-relaxed text-muted">{text}</dd>
      </div>
    </Item>
  )
}

export function Counter({ to }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  useEffect(() => {
    if (!seen) return
    const controls = animate(0, to, { duration: reduce ? 0 : 1.4, ease: EASE, onUpdate: (v) => { ref.current.textContent = Math.round(v) } })
    return () => controls.stop()
  }, [seen, to, reduce])
  return <span ref={ref} className="tabular-nums">0</span>
}

export function Background() {
  const spot = useRef(null)
  useEffect(() => {
    const move = (e) => {
      if (e.pointerType === 'mouse') spot.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-grid" />
      <div className="orb -left-40 -top-40" />
      <div className="orb orb-blue -right-40 top-1/2" />
      {Array.from({ length: 18 }, (_, i) => (
        <i key={i} className="particle" style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%`, animationDelay: `-${i * 0.9}s`, animationDuration: `${9 + (i % 5) * 2}s` }} />
      ))}
      <div ref={spot} className="spotlight" />
    </div>
  )
}
