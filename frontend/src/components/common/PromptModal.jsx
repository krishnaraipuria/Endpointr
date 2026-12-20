// Asks for a single text value (new collection name, rename folder, ...).
import { useState } from 'react'
import { Button } from './Button'
import { inputCls } from './inputStyles'
import { Modal } from './Modal'

export function PromptModal({ title, label, initial = '', confirm = 'Save', onSubmit, onClose }) {
  const [value, setValue] = useState(initial)
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    try { await onSubmit(value.trim()); onClose() } finally { setBusy(false) }
  }

  return (
    <Modal title={title} onClose={onClose}>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs text-muted">{label}</label>
          <input autoFocus value={value} onChange={(e) => setValue(e.target.value)} className={inputCls} />
        </div>
        <div className="flex justify-end gap-2">
          <Button type="button" onClick={onClose}>Cancel</Button>
          <Button variant="primary" loading={busy} type="submit">{confirm}</Button>
        </div>
      </form>
    </Modal>
  )
}
