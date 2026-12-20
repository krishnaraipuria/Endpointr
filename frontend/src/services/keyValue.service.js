// Helpers for the "Key / Value" tables (params and headers).
import { uid } from '../utils/id.utils'

export const emptyRow = () => ({ id: uid(), key: '', value: '', enabled: true })

export const rowsFromObject = (obj) => {
  const rows = Object.entries(obj && typeof obj === 'object' ? obj : {}).map(([key, value]) => ({
    id: uid(),
    key,
    value: typeof value === 'string' ? value : JSON.stringify(value),
    enabled: true,
  }))
  return [...rows, emptyRow()]
}

export const objectFromRows = (rows) => {
  const out = {}
  rows.forEach((row) => {
    if (row.enabled && row.key.trim()) out[row.key.trim()] = row.value
  })
  return out
}
