export const EASE = [0.22, 1, 0.36, 1]
export const container = (delayChildren = 0, staggerChildren = 0.08) => ({ hidden: {}, show: { transition: { delayChildren, staggerChildren } } })
export const item = {
  hidden: { opacity: 0, y: 18, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.65, ease: EASE } },
}
export const glow = (e) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
}
