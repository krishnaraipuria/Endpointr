// Colours / labels for HTTP methods, status codes and response times.

const METHOD_COLORS = {
  GET: 'text-emerald-400',
  POST: 'text-amber-400',
  PUT: 'text-sky-400',
  PATCH: 'text-violet-400',
  DELETE: 'text-red-400',
  OPTIONS: 'text-pink-400',
  HEAD: 'text-teal-400',
}

export const methodColor = (method = 'GET') => METHOD_COLORS[method.toUpperCase()] || 'text-muted'

export const methodShort = (method = 'GET') => {
  const m = method.toUpperCase()
  return m === 'DELETE' ? 'DEL' : m === 'OPTIONS' ? 'OPT' : m
}

export const statusColor = (status) =>
  status >= 500 ? 'text-red-400'
    : status >= 400 ? 'text-amber-400'
      : status >= 300 ? 'text-sky-400'
        : status >= 200 ? 'text-emerald-400'
          : 'text-muted'

export const timeTone = (ms) => (ms < 300 ? '#34d399' : ms < 1000 ? '#fbbf24' : '#f87171')
