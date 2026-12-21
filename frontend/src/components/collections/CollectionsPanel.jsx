// Left side panel for the "Collections" section: search, the tree, and the rename/delete/move dialogs.
import { useState } from 'react'
import { folderApi, requestsApi } from '../../api'
import { Button } from '../common/Button'
import { ConfirmModal } from '../common/ConfirmModal'
import { EmptyState } from '../common/EmptyState'
import { Icon } from '../common/Icon'
import { PromptModal } from '../common/PromptModal'
import MoveModal from '../modals/MoveModal'
import { useToast } from '../../hooks/useToast'
import CollectionNode from './CollectionNode'
import RequestNode from './RequestNode'

export default function CollectionsPanel({
  collections, structures, loadStructure, refresh, activeRequestId,
  onOpenRequest, onNewCollection, onImport, onExport, onRequestRemoved, onRequestRenamed,
}) {
  const toast = useToast()
  const [openMap, setOpenMap] = useState({})
  const [query, setQuery] = useState('')
  const [modal, setModal] = useState(null) // { kind: 'prompt' | 'confirm' | 'move', ... }

  const expand = (id) => setOpenMap((m) => ({ ...m, [id]: true }))

  const newRequest = (collectionId, folderId) => setModal({
    kind: 'prompt', title: 'New request', label: 'Request name', initial: 'New Request', confirm: 'Create',
    submit: async (name) => {
      const created = folderId
        ? await requestsApi.addToFolder(collectionId, folderId, { name })
        : await requestsApi.add(collectionId, { name })
      expand(collectionId)
      if (folderId) expand(folderId)
      await loadStructure(collectionId)
      onOpenRequest(created)
    },
  })

  const newFolder = (collectionId, parentFolderId) => setModal({
    kind: 'prompt', title: parentFolderId ? 'New subfolder' : 'New folder', label: 'Folder name', initial: 'New Folder', confirm: 'Create',
    submit: async (name) => {
      await folderApi.create(collectionId, { name, parentFolderId: parentFolderId || undefined })
      expand(collectionId)
      await loadStructure(collectionId)
    },
  })

  // Everything a tree node may need, passed down as one object.
  const tree = {
    isOpen: (id) => Boolean(openMap[id]),
    toggle: (id) => setOpenMap((m) => ({ ...m, [id]: !m[id] })),
    activeRequestId,
    openRequest: onOpenRequest,
    reload: loadStructure,
    refreshCollections: refresh,
    newRequest,
    newFolder,
    onExport,
    onRequestRemoved,
    onRequestRenamed,
    ask: {
      prompt: (config) => setModal({ kind: 'prompt', ...config }),
      confirm: (config) => setModal({ kind: 'confirm', ...config }),
      move: (config) => setModal({ kind: 'move', ...config }),
    },
  }

  // Dialog actions report errors with a toast and re-throw so the dialog stays open.
  const withToast = (fn) => async (...args) => {
    try { return await fn(...args) } catch (e) { toast(e.message, 'err'); throw e }
  }

  const search = query.trim().toLowerCase()
  const matches = search
    ? Object.values(structures).flatMap((s) => s.requests.filter((r) => `${r.name} ${r.url}`.toLowerCase().includes(search)))
    : []

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex items-center gap-2 p-3">
        <div className="relative flex-1">
          <Icon name="search" className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search requests" className="w-full rounded-lg border border-line bg-bg py-1.5 pl-8 pr-2 text-sm outline-none focus:border-accent" />
        </div>
        <button onClick={onNewCollection} title="New collection" className="rounded-lg border border-line p-1.5 text-muted hover:bg-panel2 hover:text-ink"><Icon name="plus" /></button>
      </div>

      <div className="min-h-0 flex-1 overflow-auto pb-4">
        {search ? (
          matches.length
            ? matches.map((r) => <RequestNode key={r._id} request={r} depth={0} collectionId={r.collectionId} tree={tree} />)
            : <EmptyState>No loaded requests match. Expand a collection to search inside it.</EmptyState>
        ) : collections.length === 0 ? (
          <EmptyState>
            <p>No collections yet.</p>
            <div className="mt-3 flex justify-center gap-2"><Button variant="primary" onClick={onNewCollection}>New collection</Button><Button onClick={onImport}>Import</Button></div>
          </EmptyState>
        ) : collections.map((c) => <CollectionNode key={c._id} collection={c} structure={structures[c._id]} tree={tree} />)}
      </div>

      {modal?.kind === 'prompt' && (
        <PromptModal title={modal.title} label={modal.label} initial={modal.initial} confirm={modal.confirm}
          onClose={() => setModal(null)} onSubmit={withToast(modal.submit)} />
      )}
      {modal?.kind === 'confirm' && (
        <ConfirmModal title={modal.title} message={modal.message} onClose={() => setModal(null)} onConfirm={withToast(modal.submit)} />
      )}
      {modal?.kind === 'move' && (
        <MoveModal item={modal.item} folders={structures[modal.collectionId]?.folders || []} onClose={() => setModal(null)}
          onMove={async (targetFolderId) => {
            await (modal.item.type === 'request' ? folderApi.moveRequest(modal.item._id, targetFolderId) : folderApi.moveFolder(modal.item._id, targetFolderId))
            await loadStructure(modal.collectionId)
            toast('Moved')
          }} />
      )}
    </div>
  )
}
