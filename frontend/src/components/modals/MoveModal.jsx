// Pick a destination folder for a request or folder (the backend can only move into a folder).
import { useState } from 'react'
import { Icon } from '../common/Icon'
import { Modal } from '../common/Modal'
import { useToast } from '../../hooks/useToast'

export default function MoveModal({ item, folders, onMove, onClose }) {
  const toast = useToast()
  const [busy, setBusy] = useState(false)

  const childrenOf = (parentId) => folders.filter((f) => (f.parentFolderId || null) === parentId)

  // A folder can't be moved into itself or into its own sub-folders.
  const blocked = new Set()
  if (item.type === 'folder') {
    const collect = (id) => { blocked.add(id); childrenOf(id).forEach((f) => collect(f._id)) }
    collect(item._id)
  }

  const move = async (folderId) => {
    setBusy(true)
    try { await onMove(folderId); onClose() } catch (e) { toast(e.message, 'err') } finally { setBusy(false) }
  }

  const renderFolder = (folder, depth) => (
    <div key={folder._id}>
      <button disabled={busy || blocked.has(folder._id)} onClick={() => move(folder._id)} style={{ paddingLeft: 12 + depth * 16 }}
        className="flex w-full items-center gap-2 py-2 pr-3 text-left text-sm hover:bg-white/5 disabled:opacity-30">
        <Icon name="folder" className="w-4 h-4 text-muted" />{folder.name}
      </button>
      {childrenOf(folder._id).map((child) => renderFolder(child, depth + 1))}
    </div>
  )

  return (
    <Modal title={`Move “${item.name}”`} onClose={onClose}>
      {folders.length === 0
        ? <p className="text-sm text-muted">Create a folder in this collection first.</p>
        : <div className="max-h-72 overflow-auto rounded-lg border border-line">{childrenOf(null).map((f) => renderFolder(f, 0))}</div>}
    </Modal>
  )
}
