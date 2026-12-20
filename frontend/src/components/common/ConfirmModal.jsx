import { useState } from 'react'
import { Button } from './Button'
import { Modal } from './Modal'

export function ConfirmModal({ title, message, confirm = 'Delete', onConfirm, onClose }) {
  const [busy, setBusy] = useState(false)

  const run = async () => {
    setBusy(true)
    try { await onConfirm(); onClose() } finally { setBusy(false) }
  }

  return (
    <Modal title={title} onClose={onClose}>
      <p className="text-sm text-muted">{message}</p>
      <div className="mt-5 flex justify-end gap-2">
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="danger" loading={busy} onClick={run}>{confirm}</Button>
      </div>
    </Modal>
  )
}
