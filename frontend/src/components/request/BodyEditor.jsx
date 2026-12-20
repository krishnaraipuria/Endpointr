// "Body" tab: raw JSON editor with validation + beautify.
import { inputCls } from '../common/inputStyles'

export default function BodyEditor({ value, onChange }) {
  let valid = true
  if (value.trim()) {
    try { JSON.parse(value) } catch { valid = false }
  }
  const beautify = () => {
    try { onChange(JSON.stringify(JSON.parse(value), null, 2)) } catch { /* invalid JSON, nothing to format */ }
  }

  return (
    <div className="flex h-full min-h-40 flex-col gap-2">
      <div className="flex items-center justify-between text-xs">
        <span className="rounded bg-panel2 px-2 py-1 text-muted">raw · JSON</span>
        <div className="flex items-center gap-3">
          {value.trim() && <span className={valid ? 'text-emerald-400' : 'text-amber-400'}>{valid ? '✓ valid JSON' : 'Invalid JSON'}</span>}
          <button onClick={beautify} disabled={!valid || !value.trim()} className="text-brand2 hover:underline disabled:opacity-40">Beautify</button>
        </div>
      </div>
      <textarea value={value} onChange={(e) => onChange(e.target.value)} spellCheck={false}
        placeholder={'{\n  "name": "Ada"\n}'} className={`${inputCls} min-h-36 flex-1 resize-none font-mono text-[13px] leading-6`} />
      <p className="text-xs text-muted">Bodies are sent as JSON for POST, PUT and PATCH.</p>
    </div>
  )
}
