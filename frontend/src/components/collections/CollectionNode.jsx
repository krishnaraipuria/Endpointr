// A collection row; loads and shows its folders + root-level requests when opened.
import { collectionApi } from '../../api'
import { Icon } from '../common/Icon'
import { Menu } from '../common/Menu'
import { Spinner } from '../common/Spinner'
import FolderNode from './FolderNode'
import RequestNode from './RequestNode'

export default function CollectionNode({ collection, structure, tree }) {
  const isOpen = tree.isOpen(collection._id)

  const toggle = () => {
    tree.toggle(collection._id)
    if (!structure) tree.reload(collection._id)
  }
  const rename = () => tree.ask.prompt({
    title: 'Rename collection', label: 'Name', initial: collection.name,
    submit: async (name) => { await collectionApi.update(collection._id, { name }); await tree.refreshCollections() },
  })
  const remove = () => tree.ask.confirm({
    title: 'Delete collection', message: `Delete “${collection.name}” with all its folders and requests?`,
    submit: async () => { await collectionApi.remove(collection._id); await tree.refreshCollections() },
  })

  return (
    <div>
      <div onClick={toggle} className="group flex cursor-pointer items-center gap-1.5 px-2.5 py-1 text-sm font-medium hover:bg-white/5">
        <Icon name="chevron" className={`w-3 h-3 shrink-0 text-muted transition ${isOpen ? 'rotate-90' : ''}`} />
        <Icon name="collections" className="w-3.5 h-3.5 shrink-0 text-ink" />
        <span className="min-w-0 flex-1 truncate">{collection.name}</span>
        <span className="opacity-0 focus-within:opacity-100 group-hover:opacity-100">
          <Menu items={[
            { label: 'Add request', icon: 'plus', onClick: () => tree.newRequest(collection._id) },
            { label: 'Add folder', icon: 'folder', onClick: () => tree.newFolder(collection._id) },
            { label: 'Rename', icon: 'edit', onClick: rename },
            { label: 'Export (Postman v2.1)', icon: 'export', onClick: () => tree.onExport(collection) },
            { label: 'Delete', icon: 'trash', danger: true, onClick: remove },
          ]} />
        </span>
      </div>

      {isOpen && (!structure
        ? <div className="px-8 py-2 text-muted"><Spinner /></div>
        : <>
          {structure.folders.filter((f) => !f.parentFolderId).map((f) => <FolderNode key={f._id} folder={f} structure={structure} depth={1} collectionId={collection._id} tree={tree} />)}
          {structure.requests.filter((r) => !r.folderId).map((r) => <RequestNode key={r._id} request={r} depth={1} collectionId={collection._id} tree={tree} />)}
          {!structure.folders.length && !structure.requests.length && <div className="py-1 pl-9 text-xs text-muted">No requests yet</div>}
        </>)}
    </div>
  )
}
