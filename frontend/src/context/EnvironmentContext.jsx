// Environments + the one that is "active" (the picker in the top bar).
// The active environment's id is sent as `enviromentId` when a request is executed,
// so {{variables}} in the URL are resolved from it.
import { createContext, useCallback, useEffect, useMemo, useState } from 'react'
import { environmentApi } from '../api'
import { STORAGE_KEYS } from '../constants/app.constants'
import { useToast } from '../hooks/useToast'

export const EnvironmentContext = createContext(null)

export function EnvironmentProvider({ children }) {
  const toast = useToast()
  const [environments, setEnvironments] = useState(null) // null = still loading
  const [activeId, setActiveIdState] = useState(() => localStorage.getItem(STORAGE_KEYS.activeEnvironment))

  const setActiveId = useCallback((id) => {
    setActiveIdState(id || null)
    if (id) localStorage.setItem(STORAGE_KEYS.activeEnvironment, id)
    else localStorage.removeItem(STORAGE_KEYS.activeEnvironment)
  }, [])

  const refresh = useCallback(async () => {
    try {
      const list = await environmentApi.getAll()
      setEnvironments(list)
      setActiveIdState((current) => (list.some((e) => e._id === current) ? current : null))
    } catch (error) {
      toast(error.message, 'err')
      setEnvironments([])
    }
  }, [toast])

  useEffect(() => { refresh() }, [refresh])

  const createEnvironment = useCallback(async (name) => {
    const env = await environmentApi.create(name)
    setEnvironments((list) => [{ ...env, variables: env.variables || [] }, ...(list || [])])
    return env
  }, [])

  const removeEnvironment = useCallback(async (id) => {
    await environmentApi.remove(id)
    setEnvironments((list) => list.filter((e) => e._id !== id))
    setActiveIdState((current) => (current === id ? null : current))
  }, [])

  const replaceEnvironment = useCallback((env) => {
    setEnvironments((list) => list.map((e) => (e._id === env._id ? env : e)))
  }, [])

  const value = useMemo(
    () => ({ environments, activeId, setActiveId, refresh, createEnvironment, removeEnvironment, replaceEnvironment }),
    [environments, activeId, setActiveId, refresh, createEnvironment, removeEnvironment, replaceEnvironment],
  )
  return <EnvironmentContext.Provider value={value}>{children}</EnvironmentContext.Provider>
}
