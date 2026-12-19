const BASE = '/api/v1'
export const BACKEND_URL = import.meta.env.VITE_BACKEND_URL
const TOKEN_KEY = 'endpointr_token'
const REFRESH_KEY = 'endpointr_refresh'

let token = localStorage.getItem(TOKEN_KEY)
let onAuthLost = null

export const getToken = () => token
export const setTokens = (access, refresh) => {
  token = access || null
  if (access) localStorage.setItem(TOKEN_KEY, access)
  else localStorage.removeItem(TOKEN_KEY)
  if (refresh) localStorage.setItem(REFRESH_KEY, refresh)
  else if (!access) localStorage.removeItem(REFRESH_KEY)
}
export const setAuthLostHandler = (fn) => { onAuthLost = fn }

export class ApiError extends Error {
  constructor(message, status, payload) {
    super(message)
    this.status = status
    this.payload = payload
  }
}

let refreshing = null
export function refreshSession() {
  if (!refreshing) {
    refreshing = fetch(`${BASE}/users/refresh-token`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshtoken: localStorage.getItem(REFRESH_KEY) || undefined }),
    })
      .then(async (r) => {
        const j = await r.json().catch(() => null)
        if (!r.ok || !j?.data?.accesstoken) throw new ApiError(j?.message || 'Session expired', r.status, j)
        setTokens(j.data.accesstoken, j.data.refreshtoken)
        return j.data.accesstoken
      })
      .finally(() => { refreshing = null })
  }
  return refreshing
}

async function call(path, { method = 'GET', body, query, retry = true } = {}) {
  const qs = query
    ? '?' + new URLSearchParams(Object.entries(query).filter(([, v]) => v !== undefined && v !== null && v !== '')).toString()
    : ''
  const headers = {}
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (token) headers.Authorization = `Bearer ${token}`

  let res
  try {
    res = await fetch(`${BASE}${path}${qs}`, {
      method,
      headers,
      credentials: 'include',
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new ApiError('Cannot reach the Endpointr server. Is the backend running on port 8000?', 0)
  }
  const json = await res.json().catch(() => null)

  if (res.status === 401 && retry && !path.startsWith('/users/')) {
    try {
      await refreshSession()
      return call(path, { method, body, query, retry: false })
    } catch {
      setTokens(null)
      onAuthLost?.()
    }
  }
  if (!res.ok) throw new ApiError(json?.message || res.statusText || 'Request failed', res.status, json)
  return json && 'data' in json ? json.data : json
}


export const api = {
  health: () => call('/healthcheck'),

  //users
  register: (b) => call('/users/register', { method: 'POST', body: b }),
  login: (b) => call('/users/login', { method: 'POST', body: b }),
  logout: () => call('/users/logout', { method: 'POST' }),
  googleUrl: `${BACKEND_URL}${BASE}/users/auth/google`,

  //execute (returns { status, statusText, url, headers, data, responseTime })
  execute: (payload) => call('/request/execute', { method: 'POST', body: payload }),

  //collections
  collections: () => call('/collections/get'),
  createCollection: (b) => call('/collections/create', { method: 'POST', body: b }),
  updateCollection: (id, b) => call(`/collections/update/${id}`, { method: 'PATCH', body: b }),
  deleteCollection: (id) => call(`/collections/delete/${id}`, { method: 'DELETE' }),
  structure: (id) => call(`/folders/collection-structure/${id}`),

  //folders
  createFolder: (collectionId, b) => call(`/folders/createfolder/${collectionId}`, { method: 'POST', body: b }),
  updateFolder: (id, b) => call(`/folders/folder/${id}`, { method: 'PATCH', body: b }),
  deleteFolder: (id) => call(`/folders/folder/${id}`, { method: 'DELETE' }),
  moveRequest: (requestId, folderId) => call(`/folders/move/${requestId}/${folderId}`, { method: 'PUT' }),
  moveFolder: (folderId, targetId) => call(`/folders/move-folder/${folderId}/${targetId}`, { method: 'PUT' }),
  duplicateRequest: (id) => call(`/folders/duplicate-request/${id}`, { method: 'POST' }),

  //saved requests
  addRequest: (collectionId, b) => call(`/requests/add/${collectionId}`, { method: 'POST', body: b }),
  addRequestToFolder: (collectionId, folderId, b) => call(`/requests/add/${collectionId}/${folderId}`, { method: 'POST', body: b }),
  updateRequest: (collectionId, id, b) => call(`/requests/update/${collectionId}/${id}`, { method: 'PATCH', body: b }),
  deleteRequest: (collectionId, id) => call(`/requests/delete/${collectionId}/${id}`, { method: 'DELETE' }),

  //history
  history: (page = 1, limit = 20) => call('/history/get', { query: { page, limit } }),
  deleteHistory: (id) => call(`/history/delete/${id}`, { method: 'DELETE' }),
  clearHistory: () => call('/history/delete-all', { method: 'DELETE' }),

  //cookies
  cookies: () => call('/cookies/getAll'),
  addCookie: (b) => call('/cookies/add', { method: 'POST', body: b }),
  updateCookie: (b) => call('/cookies/update', { method: 'PATCH', body: b }),
  deleteCookieById: (id) => call(`/cookies/deleteById/${id}`, { method: 'DELETE' }),
  deleteCookiesByDomain: (domain) => call('/cookies/deleteByDomain', { method: 'DELETE', query: { domain } }),
  clearCookies: () => call('/cookies/deleteAll', { method: 'DELETE' }),

  //environments
  environments: () => call('/environments/get-all'),
  createEnvironment: (name) => call('/environments/create', { method: 'POST', body: { name } }),
  addVariable: (envId, b) => call(`/environments/add-variable/${envId}`, { method: 'POST', body: b }),
  updateVariable: (envId, varId, b) => call(`/environments/update-variable/${envId}/${varId}`, { method: 'PATCH', body: b }),
  revealVariable: (envId, varId) => call(`/environments/show-sensitive-variable/${envId}/${varId}`),
  deleteVariable: (envId, varId) => call(`/environments/delete-variable/${envId}/${varId}`, { method: 'DELETE' }),

  //import/export
  importCollection: (jsonString) => call('/import-export/import', { method: 'POST', body: { collectionsJSON: jsonString } }),
  exportCollection: (id, environmentId) => call(`/import-export/export/${id}`, { query: { environmentId } }),
}
