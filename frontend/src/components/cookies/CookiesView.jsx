// Full-width view for the "Cookies" section: cookies grouped by domain.
import { useCallback, useEffect, useMemo, useState } from 'react'
import { cookieApi } from '../../api'
import { Button } from '../common/Button'
import { ConfirmModal } from '../common/ConfirmModal'
import { EmptyState } from '../common/EmptyState'
import { Icon } from '../common/Icon'
import { Spinner } from '../common/Spinner'
import { useToast } from '../../hooks/useToast'
import CookieModal from './CookieModal'

export default function CookiesView() {
  const toast = useToast()
  const [cookies, setCookies] = useState(null)
  const [modal, setModal] = useState(null) // { kind: 'cookie', cookie? } | { kind: 'confirm', title, message, run }

  const load = useCallback(
    () => cookieApi.getAll().then(setCookies).catch((e) => { toast(e.message, 'err'); setCookies([]) }),
    [toast],
  )
  useEffect(() => { load() }, [load])

  const groups = useMemo(() => {
    const byDomain = {}
    ;(cookies || []).forEach((c) => (byDomain[c.domain] ||= []).push(c))
    return Object.entries(byDomain).sort(([a], [b]) => a.localeCompare(b))
  }, [cookies])

  if (!cookies) return <div className="grid h-full place-items-center text-muted"><Spinner className="w-6 h-6" /></div>

  const failWithToast = (e) => { toast(e.message, 'err'); throw e }

  return (
    <div className="h-full overflow-auto p-4">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">Cookie manager</h2>
            <p className="mt-1 text-sm text-muted">Cookies from responses are saved automatically, encrypted, and sent back to matching domains and paths.</p>
          </div>
          <div className="flex gap-2">
            <Button onClick={load}><Icon name="refresh" />Refresh</Button>
            <Button variant="primary" onClick={() => setModal({ kind: 'cookie' })}><Icon name="plus" />Add cookie</Button>
            {cookies.length > 0 && (
              <Button variant="danger" onClick={() => setModal({ kind: 'confirm', title: 'Delete all cookies', message: 'Remove every stored cookie?', run: () => cookieApi.clear().then(load).catch(failWithToast) })}>Delete all</Button>
            )}
          </div>
        </div>

        {groups.length === 0 && <EmptyState><Icon name="cookie" className="mx-auto mb-3 h-8 w-8 opacity-40" />No cookies stored yet.</EmptyState>}

        <div className="mt-5 space-y-4">
          {groups.map(([domain, list]) => (
            <div key={domain} className="overflow-hidden rounded-xl border border-line">
              <div className="flex items-center justify-between bg-panel2 px-4 py-2.5">
                <span className="flex items-center gap-2 text-sm font-medium"><Icon name="globe" className="w-4 h-4 text-ink" />{domain}<span className="text-xs font-normal text-muted">{list.length}</span></span>
                <button onClick={() => setModal({ kind: 'confirm', title: `Delete cookies for ${domain}`, message: 'Remove all cookies for this domain?', run: () => cookieApi.removeByDomain(domain).then(load).catch(failWithToast) })} className="text-xs text-muted hover:text-red-400">Delete domain</button>
              </div>
              <table className="w-full text-sm">
                <tbody>
                  {list.map((c) => (
                    <tr key={c._id} className="border-t border-line/60">
                      <td className="w-1/4 px-4 py-2 font-mono text-[13px]">{c.name}</td>
                      <td className="max-w-0 truncate px-2 py-2 font-mono text-[13px] text-muted" title={c.value}>{c.value}</td>
                      <td className="whitespace-nowrap px-2 py-2 text-xs text-muted">
                        {c.path}{c.secure && ' · Secure'}{c.httpOnly && ' · HttpOnly'}{c.sameSite && ` · ${c.sameSite}`}
                        <div>{c.expiresAt ? `exp ${new Date(c.expiresAt).toLocaleString()}` : 'session'}</div>
                      </td>
                      <td className="whitespace-nowrap p-2 text-right">
                        <button aria-label="Edit cookie" onClick={() => setModal({ kind: 'cookie', cookie: c })} className="p-1 text-muted hover:text-ink"><Icon name="edit" className="w-3.5 h-3.5" /></button>
                        <button onClick={() => cookieApi.removeById(c._id).then(load).catch((e) => toast(e.message, 'err'))} className="p-1 text-muted hover:text-red-400"><Icon name="trash" className="w-3.5 h-3.5" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      </div>

      {modal?.kind === 'cookie' && <CookieModal cookie={modal.cookie} onDone={load} onClose={() => setModal(null)} />}
      {modal?.kind === 'confirm' && <ConfirmModal title={modal.title} message={modal.message} onClose={() => setModal(null)} onConfirm={modal.run} />}
    </div>
  )
}
