import { useEffect, useRef, useState } from 'react'

const KEY = 'endpointr_panes'
const DEFAULTS = { side: 288, top: null } // top: null means half and half
export const MIN = { side: 200, maxSide: 520, request: 160, response: 130 }
const clamp = (value, min, max) => Math.min(Math.max(value, min), Math.max(min, max))

const load = () => {
  try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY)) } } catch { return DEFAULTS }
}

export function usePaneSizes() {
  const [sizes, setSizes] = useState(load)
  const sideRef = useRef(null)
  const splitRef = useRef(null)

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(sizes)) } catch { /* storage unavailable */ }
  }, [sizes])

  const setSide = (width) => setSizes((s) => ({ ...s, side: clamp(width, MIN.side, MIN.maxSide) }))
  const setTop = (height) => {
    const total = splitRef.current.clientHeight
    setSizes((s) => ({ ...s, top: clamp(height, MIN.request, total - MIN.response - 6) }))
  }

  return {
    sizes,
    sideRef,
    splitRef,
    dragSide: (e) => setSide(e.clientX - sideRef.current.getBoundingClientRect().left),
    stepSide: (delta) => setSide(sideRef.current.offsetWidth + delta),
    dragTop: (e) => setTop(e.clientY - splitRef.current.getBoundingClientRect().top),
    stepTop: (delta) => setTop(splitRef.current.firstElementChild.offsetHeight + delta),
    resetSide: () => setSizes((s) => ({ ...s, side: DEFAULTS.side })),
    resetTop: () => setSizes((s) => ({ ...s, top: null })),
  }
}
