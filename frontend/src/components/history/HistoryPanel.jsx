// Left side panel for the "History" section (GET /history/get, paginated).
import { useCallback, useEffect, useState } from 'react'
import { historyApi } from '../../api'
import { Button } from '../common/Button'
import { ConfirmModal } from '../common/ConfirmModal'
import { EmptyState } from '../common/EmptyState'
import { Icon } from '../common/Icon'
import { Spinner } from '../common/Spinner'
import { useToast } from '../../hooks/useToast'
import { summarizeResults } from '../../services/test.service'
import { timeAgo } from '../../utils/format.utils'
import { methodColor, methodShort, statusColor } from '../../utils/http.utils'

const PAGE_SIZE = 20

export default function HistoryPanel({ refreshKey, onOpen }) {
  const toast = useToast()
  const [items, setItems] = useState([])
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(false)
  const [loading, setLoading] = useState(true)
  const [confirmClear, setConfirmClear] = useState(false)

  const load = useCallback(async (pageNumber, replace) => {
    setLoading(true)
    try {
      const rows = await historyApi.getAll(pageNumber, PAGE_SIZE)
      setItems((current) => (replace ? rows : [...current, ...rows]))
      setHasMore(rows.length === PAGE_SIZE)
      setPage(pageNumber)
    } catch (e) { toast(e.message, 'err') } finally { setLoading(false) }
  }, [toast])

  useEffect(() => { load(1, true) }, [load, refreshKey])

  const removeOne = (e, id) => {
    e.stopPropagation()
    historyApi.remove(id).then(() => setItems((list) => list.filter((h) => h._id !== id))).catch((err) => toast(err.message, 'err'))
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex items-center justify-between px-3 py-3">
        <span className="text-[13px] font-medium">Request history</span>
        {items.length > 0 && <button onClick={() => setConfirmClear(true)} className="text-xs text-muted hover:text-red-400">Clear all</button>}
      </div>

      <div className="min-h-0 flex-1 overflow-auto pb-4">
        {!loading && items.length === 0 && <EmptyState>Requests you send will show up here.</EmptyState>}
        {items.map((h) => {
          const tests = summarizeResults(h.testResults)
          return (
          <div key={h._id} onClick={() => onOpen(h)} className="group cursor-pointer border-b border-line/40 px-3 py-1.5 hover:bg-white/5">
            <div className="flex items-center gap-2 text-sm">
              <span className={`w-9 shrink-0 text-[10px] font-mono font-semibold ${methodColor(h.method)}`}>{methodShort(h.method)}</span>
              <span className="min-w-0 flex-1 truncate font-mono text-[12px]">{h.url}</span>
              <button onClick={(e) => removeOne(e, h._id)} className="opacity-0 text-muted hover:text-red-400 group-hover:opacity-100"><Icon name="trash" className="w-3.5 h-3.5" /></button>
            </div>
            <div className="mt-1 flex gap-3 pl-11 text-[11px] text-muted">
              <b className={statusColor(h.statusCode)}>{h.statusCode}</b><span>{h.timeTaken} ms</span><span>{timeAgo(h.createdAt)}</span>
              {tests?.run > 0 && <span className={tests.failed ? 'text-red-300' : 'text-emerald-300'}>{tests.passed}/{tests.run} tests</span>}
            </div>
          </div>
          )
        })}
        {loading && <div className="grid place-items-center py-6 text-muted"><Spinner /></div>}
        {hasMore && !loading && <div className="p-3"><Button className="w-full" onClick={() => load(page + 1, false)}>Load more</Button></div>}
      </div>

      {confirmClear && (
        <ConfirmModal title="Clear history" message="Delete your entire request history?" confirm="Clear all" onClose={() => setConfirmClear(false)}
          onConfirm={async () => { await historyApi.clear(); setItems([]); setHasMore(false) }} />
      )}
    </div>
  )
}
