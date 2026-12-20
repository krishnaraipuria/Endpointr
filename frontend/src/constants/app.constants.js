// App-wide constants (frontend equivalent of backend/src/constants.js)

export const REPO_URL = 'https://github.com/krishnaraipuria/Endpointr'
export const AUTHOR_URL = 'https://github.com/krishnaraipuria'

export const ROUTES = {
  home: '/',
  login: '/login',
  signup: '/signup',
  dashboard: '/dashboard',
}

export const STORAGE_KEYS = {
  accessToken: 'endpointr_token',
  refreshToken: 'endpointr_refresh',
  activeEnvironment: 'endpointr_active_env',
}

export const HTTP_METHODS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS', 'HEAD']

export const AUTH_TYPES = [
  { value: 'none', label: 'No auth' },
  { value: 'bearer', label: 'Bearer token' },
  { value: 'basic', label: 'Basic auth' },
  { value: 'apikey', label: 'API key' },
]

// The backend never returns saved credentials in clear text; it returns this placeholder.
// Sending it back (with useSavedAuth) tells the backend "keep the stored value".
export const MASKED_VALUE = '********'

export const WORKSPACE_SECTIONS = {
  collections: 'collections',
  environments: 'environments',
  history: 'history',
  cookies: 'cookies',
}
