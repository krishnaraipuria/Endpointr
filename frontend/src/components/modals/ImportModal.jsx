// Import a Postman Collection v2.1 file (drop, choose, or paste). Shows the backend's warnings afterwards.
import { useRef, useState } from 'react'
import { importExportApi } from '../../api'
import { Button } from '../common/Button'
import { Icon } from '../common/Icon'
import { inputCls } from '../common/inputStyles'
import { Modal } from '../common/Modal'
import { useToast } from '../../hooks/useToast'

export default function ImportModal({ onImported, onClose }) {
  const toast = useToast()
  const fileInput = useRef(null)
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [warnings, setWarnings] = useState(null)

  const readFile = async (file) => {
    if (!file) return
    setText(await file.text())
    setError('')
  }

  const runImport = async () => {
    setError('')
    try { JSON.parse(text) } catch { return setError('That is not valid JSON.') }
    setBusy(true)
    try {
      const result = await importExportApi.importCollection(text)
      const payload = result?.data || result
      const collection = payload?.collection || payload
      const importWarnings = Array.isArray(payload?.warnings) ? payload.warnings : []
      await onImported()
      if (importWarnings.length > 0) setWarnings(importWarnings)
      else { toast(`Imported “${collection.name}”`); onClose() }
    } catch (e) {
      setError(e.message)
    } finally {
      setBusy(false)
    }
  }

  if (warnings) {
    return (
      <Modal title="Collections imported with warnings" onClose={onClose} width="max-w-xl">
        <ul className="max-h-72 list-disc space-y-2 overflow-auto pl-5 text-sm text-muted">
          {warnings.map((warning, index) => (
            <li key={index} className="whitespace-pre-wrap break-words">
              {typeof warning === 'string' ? warning : JSON.stringify(warning, null, 2) || String(warning)}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex justify-end"><Button variant="primary" onClick={onClose}>OK</Button></div>
      </Modal>
    )
  }

  return (
    <Modal title="Import collection" onClose={onClose} width="max-w-xl">
      <div onDragOver={(e) => { e.preventDefault(); setDragging(true) }} onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); readFile(e.dataTransfer.files[0]) }}
        className={`grid place-items-center rounded-xl border border-dashed px-4 py-8 text-center transition ${dragging ? 'border-brand bg-brand/10' : 'border-line'}`}>
        <Icon name="upload" className="mb-2 h-7 w-7 text-muted" />
        <div className="font-medium">Drop a collection file here</div>
        <div className="text-sm text-muted">or <button onClick={() => fileInput.current.click()} className="text-brand2 hover:underline">choose a .json file</button></div>
        <input ref={fileInput} type="file" accept=".json,application/json" hidden onChange={(e) => readFile(e.target.files[0])} />
      </div>
      <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="…or paste Postman Collection v2.1 JSON" rows={6} spellCheck={false} className={`${inputCls} mt-3 resize-none font-mono text-xs`} />
      <p className="mt-2 text-xs text-muted">Supported: Postman Collection v2.1 with raw JSON bodies and Bearer / Basic / API key auth. Collection variables become an environment.</p>
      {error && <div className="mt-3 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">{error}</div>}
      <div className="mt-4 flex justify-end gap-2"><Button onClick={onClose}>Cancel</Button><Button variant="primary" loading={busy} disabled={!text.trim()} onClick={runImport}>Import</Button></div>
    </Modal>
  )
}
