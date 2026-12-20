// "Save request": choose a name, a collection (or create one) and an optional folder.
import { useEffect, useState } from 'react'
import { Button } from '../common/Button'
import { inputCls } from '../common/inputStyles'
import { Modal } from '../common/Modal'
import { useToast } from '../../hooks/useToast'

export default function SaveRequestModal({ tab, collections, structures, loadStructure, onSave, onClose }) {
  const toast = useToast()
  const [name, setName] = useState(tab.name)
  const [collectionId, setCollectionId] = useState(collections[0]?._id || 'new')
  const [newCollectionName, setNewCollectionName] = useState('My Collection')
  const [folderId, setFolderId] = useState('')
  const [busy, setBusy] = useState(false)

  const isNewCollection = collectionId === 'new'
  const folders = isNewCollection ? [] : structures[collectionId]?.folders || []

  useEffect(() => {
    if (!isNewCollection && !structures[collectionId]) loadStructure(collectionId)
    setFolderId('')
  }, [collectionId]) // eslint-disable-line react-hooks/exhaustive-deps

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    try {
      await onSave({
        name: name.trim() || 'Untitled Request',
        collectionId: isNewCollection ? null : collectionId,
        newCollectionName: newCollectionName.trim() || 'My Collection',
        folderId: folderId || null,
      })
      onClose()
    } catch (err) { toast(err.message, 'err') } finally { setBusy(false) }
  }

  return (
    <Modal title="Save request" onClose={onClose}>
      <form onSubmit={submit} className="space-y-4">
        <label className="block"><span className="mb-1.5 block text-xs text-muted">Request name</span><input autoFocus value={name} onChange={(e) => setName(e.target.value)} className={inputCls} /></label>
        <label className="block"><span className="mb-1.5 block text-xs text-muted">Collection</span>
          <select value={collectionId} onChange={(e) => setCollectionId(e.target.value)} className={inputCls}>
            {collections.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
            <option value="new">＋ New collection…</option>
          </select>
        </label>
        {isNewCollection && <label className="block"><span className="mb-1.5 block text-xs text-muted">New collection name</span><input value={newCollectionName} onChange={(e) => setNewCollectionName(e.target.value)} className={inputCls} /></label>}
        {folders.length > 0 && (
          <label className="block"><span className="mb-1.5 block text-xs text-muted">Folder (optional)</span>
            <select value={folderId} onChange={(e) => setFolderId(e.target.value)} className={inputCls}>
              <option value="">Collection root</option>
              {folders.map((f) => <option key={f._id} value={f._id}>{f.name}</option>)}
            </select>
          </label>
        )}
        <div className="flex justify-end gap-2"><Button type="button" onClick={onClose}>Cancel</Button><Button variant="primary" type="submit" loading={busy}>Save</Button></div>
      </form>
    </Modal>
  )
}
