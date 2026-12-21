// Colours / labels for HTTP methods, status codes and response times.

const METHOD_COLORS = {
  GET: 'text-emerald-300',
  POST: 'text-amber-300',
  PUT: 'text-sky-300',
  PATCH: 'text-violet-300',
  DELETE: 'text-red-300',
  OPTIONS: 'text-pink-300',
  HEAD: 'text-teal-300',
}

export const methodColor = (method = 'GET') => METHOD_COLORS[method.toUpperCase()] || 'text-muted'

export const methodShort = (method = 'GET') => {
  const m = method.toUpperCase()
  return m === 'DELETE' ? 'DEL' : m === 'OPTIONS' ? 'OPT' : m
}

export const statusColor = (status) =>
  status >= 500 ? 'text-red-300'
    : status >= 400 ? 'text-amber-300'
      : status >= 300 ? 'text-sky-300'
        : status >= 200 ? 'text-emerald-300'
          : 'text-muted'

export const timeTone = (ms) => (ms < 300 ? '#4cc38a' : ms < 1000 ? '#fbbf24' : '#f87171')
