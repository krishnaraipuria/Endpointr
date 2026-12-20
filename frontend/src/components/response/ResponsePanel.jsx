// Bottom half of the workspace: body / headers on the left, status + response-time circle on the right.
import { useMemo, useState } from 'react'
import { Icon } from '../common/Icon'
import { useToast } from '../../hooks/useToast'
import { escapeHtml, highlightJson, responseToText, sizeOf } from '../../services/response.service'
import { formatBytes } from '../../utils/format.utils'
import { statusColor } from '../../utils/http.utils'
import ResponseError from './ResponseError'
import ResponseRing from './ResponseRing'

export default function ResponsePanel({ tab }) {
  const toast = useToast()
  const [view, setView] = useState('body') // body | headers
  const [mode, setMode] = useState('pretty') // pretty | raw
  const { response, loading, error } = tab

  const text = useMemo(() => (response ? responseToText(response.data, mode === 'pretty') : ''), [response, mode])
  const headers = response ? Object.entries(response.headers || {}) : []
  const size = response ? sizeOf(response.data) : null
  const isJson = response && typeof response.data !== 'string'

  const copy = () => navigator.clipboard.writeText(text).then(() => toast('Response copied'))

  return (
    <div className="flex h-full min-h-0 flex-col border-t border-line bg-panel">
      <div className="flex items-center gap-1 border-b border-line px-4">
        {[['body', 'Body'], ['headers', `Headers${response ? ` (${headers.length})` : ''}`]].map(([key, label]) => (
          <button key={key} onClick={() => setView(key)}
            className={`-mb-px border-b-2 px-3 py-2.5 text-sm ${view === key ? 'border-accent text-ink' : 'border-transparent text-muted hover:text-ink'}`}>{label}</button>
        ))}
        {response && view === 'body' && (
          <div className="ml-3 flex rounded-lg bg-bg p-0.5 text-xs">
            {['pretty', 'raw'].map((m) => (
              <button key={m} onClick={() => setMode(m)} className={`rounded-md px-2.5 py-1 capitalize ${mode === m ? 'bg-panel2 text-ink' : 'text-muted'}`}>{m}</button>
            ))}
          </div>
        )}
        <div className="ml-auto flex items-center gap-4 text-xs">
          {response && <>
            <span className="text-muted">Status: <b className={statusColor(response.status)}>{response.status} {response.statusText}</b></span>
            <span className="text-muted">Size: <b className="text-ink">{formatBytes(size)}</b></span>
            <button onClick={copy} title="Copy response" className="rounded p-1 text-muted hover:bg-white/5 hover:text-ink"><Icon name="copy" /></button>
          </>}
        </div>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-[1fr_auto]">
        <div className="min-h-0 overflow-auto">
          {loading && <div className="grid h-full place-items-center text-sm text-muted"><span className="pulse-soft">Sending request…</span></div>}
          {!loading && error && <ResponseError message={error} />}
          {!loading && !error && !response && (
            <div className="grid h-full place-items-center px-6 text-center text-sm text-muted">
              <div><Icon name="send" className="mx-auto mb-3 h-8 w-8 opacity-40" />Click <b className="text-ink">Send</b> to get a response</div>
            </div>
          )}
          {!loading && response && view === 'body' && (
            <pre className="p-4 font-mono text-[13px] leading-6 whitespace-pre-wrap break-all"
              dangerouslySetInnerHTML={{ __html: isJson ? highlightJson(text) : escapeHtml(text) }} />
          )}
          {!loading && response && view === 'headers' && (
            <table className="w-full text-sm">
              <tbody>
                {headers.map(([key, value]) => (
                  <tr key={key} className="border-b border-line/60">
                    <td className="w-1/3 px-4 py-2 font-mono text-[13px] text-muted">{key}</td>
                    <td className="px-4 py-2 font-mono text-[13px] break-all">{String(value)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* response-time circle (right side) */}
        <aside className="hidden w-52 flex-col items-center justify-center gap-4 border-l border-line bg-bg/40 p-4 sm:flex">
          <ResponseRing ms={response?.responseTime} pending={loading} />
          <div className="text-center">
            <div className="text-[11px] uppercase tracking-widest text-muted">Response time</div>
            {response && !loading && (
              <div className="mt-2 space-y-0.5 text-xs text-muted">
                <div className={`font-semibold ${statusColor(response.status)}`}>{response.status} {response.statusText}</div>
                <div>{formatBytes(size)}</div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  )
}
