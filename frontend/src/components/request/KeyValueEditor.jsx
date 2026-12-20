// Editable Key / Value table (query params, headers). A new empty row appears as you type.
import { Icon } from '../common/Icon'
import { emptyRow } from '../../services/keyValue.service'

export default function KeyValueEditor({ rows, onChange, keyPlaceholder = 'Key', valuePlaceholder = 'Value' }) {
  const update = (id, patch) => {
    let next = rows.map((row) => (row.id === id ? { ...row, ...patch } : row))
    const last = next[next.length - 1]
    if (last.key || last.value) next = [...next, emptyRow()]
    onChange(next)
  }
  const remove = (id) => {
    const next = rows.filter((row) => row.id !== id)
    onChange(next.length ? next : [emptyRow()])
  }

  return (
    <div className="overflow-hidden rounded-lg border border-line">
      <table className="w-full text-sm">
        <thead className="bg-panel2 text-left text-xs text-muted">
          <tr><th className="w-10 p-2" /><th className="p-2 font-medium">{keyPlaceholder}</th><th className="border-l border-line p-2 font-medium">{valuePlaceholder}</th><th className="w-9" /></tr>
        </thead>
        <tbody>
          {rows.map((row, index) => {
            const isLast = index === rows.length - 1
            return (
              <tr key={row.id} className="border-t border-line/70">
                <td className="p-2 text-center">
                  <input type="checkbox" checked={row.enabled} onChange={(e) => update(row.id, { enabled: e.target.checked })} className="h-3.5 w-3.5 accent-blue-500" />
                </td>
                <td><input value={row.key} onChange={(e) => update(row.id, { key: e.target.value })} placeholder={isLast ? keyPlaceholder : ''} className="w-full bg-transparent px-2 py-2 font-mono text-[13px] outline-none" /></td>
                <td className="border-l border-line/70"><input value={row.value} onChange={(e) => update(row.id, { value: e.target.value })} placeholder={isLast ? valuePlaceholder : ''} className="w-full bg-transparent px-2 py-2 font-mono text-[13px] outline-none" /></td>
                <td className="text-center">{(row.key || row.value) && <button onClick={() => remove(row.id)} className="text-muted hover:text-red-400"><Icon name="x" className="w-3.5 h-3.5" /></button>}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
