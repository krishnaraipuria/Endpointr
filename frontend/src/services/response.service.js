// Response helpers: size, text for the viewer, and JSON syntax highlighting.

export const sizeOf = (data) => new Blob([typeof data === 'string' ? data : JSON.stringify(data ?? '')]).size

export const responseToText = (data, pretty = true) =>
  typeof data === 'string' ? data : JSON.stringify(data, null, pretty ? 2 : 0)

export const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const TOKEN = /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false)\b|\bnull\b|-?\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b/g

// Returns HTML where JSON keys / strings / numbers are wrapped in coloured <span>s.
export function highlightJson(text) {
  return escapeHtml(text).replace(TOKEN, (match, str, colon, bool) => {
    if (str) return colon ? `<span class="tok-key">${str}</span>${colon}` : `<span class="tok-str">${str}</span>`
    if (bool) return `<span class="tok-bool">${match}</span>`
    if (match === 'null') return `<span class="tok-null">${match}</span>`
    return `<span class="tok-num">${match}</span>`
  })
}
