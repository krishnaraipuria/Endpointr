// State of the open request tabs (the strip above the request builder).
import { useCallback, useState } from 'react'
import { createTab } from '../services/requestTab.service'

export function useRequestTabs() {
  const [firstTab] = useState(() => createTab())
  const [tabs, setTabs] = useState([firstTab])
  const [activeId, setActiveId] = useState(firstTab.id)

  const active = tabs.find((t) => t.id === activeId) || tabs[0]

  const patchTab = useCallback((id, patch, markDirty = true) =>
    setTabs((list) => list.map((t) => (t.id === id ? { ...t, ...patch, ...(markDirty && !('dirty' in patch) && { dirty: true }) } : t))), [])

  const addTab = (tab = createTab()) => {
    setTabs((list) => [...list, tab])
    setActiveId(tab.id)
  }

  const closeTab = (id) => {
    const remaining = tabs.filter((t) => t.id !== id)
    if (!remaining.length) {
      const fresh = createTab()
      setTabs([fresh])
      setActiveId(fresh.id)
      return
    }
    setTabs(remaining)
    if (id === activeId) setActiveId(remaining[Math.max(0, tabs.findIndex((t) => t.id === id) - 1)].id)
  }

  const findByRequestId = (requestId) => tabs.find((t) => t.requestId === requestId)

  const patchByRequestId = (requestId, patch) =>
    setTabs((list) => list.map((t) => (t.requestId === requestId ? { ...t, ...patch } : t)))

  return { tabs, active, activeId, setActiveId, patchTab, addTab, closeTab, findByRequestId, patchByRequestId }
}
