// The one place that talks to the backend with fetch().
import { API_BASE } from '../config/env.config'
import { clearTokens, getAccessToken, getRefreshToken, saveTokens } from '../services/token.service'

export class ApiError extends Error {
  constructor(message, status, payload) {
    super(message)
    this.status = status
    this.payload = payload
  }
}

let onAuthLost = null
export const setAuthLostHandler = (handler) => { onAuthLost = handler }

let refreshing = null
export function refreshSession() {
  if (!refreshing) {
    refreshing = fetch(`${API_BASE}/users/refresh-token`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshtoken: getRefreshToken() || undefined }),
    })
      .then(async (res) => {
        const json = await res.json().catch(() => null)
        if (!res.ok || !json?.data?.accesstoken) throw new ApiError(json?.message || 'Session expired', res.status, json)
        saveTokens(json.data.accesstoken, json.data.refreshtoken)
        return json.data.accesstoken
      })
      .finally(() => { refreshing = null })
  }
  return refreshing
}

const toQueryString = (query) => {
  if (!query) return ''
  const entries = Object.entries(query).filter(([, v]) => v !== undefined && v !== null && v !== '')
  return entries.length ? `?${new URLSearchParams(entries)}` : ''
}

export async function http(path, { method = 'GET', body, query, retry = true } = {}) {
  const headers = {}
  const token = getAccessToken()
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (token) headers.Authorization = `Bearer ${token}`

  let res
  try {
    res = await fetch(`${API_BASE}${path}${toQueryString(query)}`, {
      method,
      headers,
      credentials: 'include',
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new ApiError('Cannot reach the Endpointr server. It may be waking up (free hosting) - try again in a few seconds.', 0)
  }
  const json = await res.json().catch(() => null)

  if (res.status === 401 && retry && !path.startsWith('/users/')) {
    try {
      await refreshSession()
      return http(path, { method, body, query, retry: false })
    } catch {
      clearTokens()
      onAuthLost?.()
    }
  }
  if (!res.ok) throw new ApiError(json?.message || res.statusText || 'Request failed', res.status, json)
  return json && 'data' in json ? json.data : json
}
