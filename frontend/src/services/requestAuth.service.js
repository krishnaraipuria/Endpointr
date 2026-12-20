// Client-side helpers for the request "Authorization" tab.
// Shape matches the backend: { type, bearer:{token}, basic:{username,password}, apikey:{key,value,addTo} }
import { MASKED_VALUE } from '../constants/app.constants'

export const defaultAuth = () => ({
  type: 'none',
  bearer: { token: '' },
  basic: { username: '', password: '' },
  apikey: { key: '', value: '', addTo: 'header' },
})

export const normalizeAuth = (auth) => {
  const base = defaultAuth()
  if (!auth || !auth.type) return base
  return {
    ...base,
    type: auth.type,
    bearer: { ...base.bearer, ...auth.bearer },
    basic: { ...base.basic, ...auth.basic },
    apikey: { ...base.apikey, ...auth.apikey },
  }
}

export const isMasked = (value) => value === MASKED_VALUE

export const applyRevealedAuth = (current, revealed) => {
  if (!revealed || revealed.type !== current.type || current.type === 'none') return current
  const active = current[current.type]
  const clear = revealed[current.type] || {}
  const merged = Object.fromEntries(
    Object.entries(active).map(([key, value]) => [key, isMasked(value) ? clear[key] ?? value : value]),
  )
  return { ...current, [current.type]: merged }
}
