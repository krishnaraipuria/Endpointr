// A folder row; renders its sub-folders and requests when open (recursive).
import { folderApi } from '../../api'
import { Icon } from '../common/Icon'
import { Menu } from '../common/Menu'
import RequestNode from './RequestNode'

export default function FolderNode({ folder, structure, depth, collectionId, tree }) {
  const isOpen = tree.isOpen(folder._id)
  const subFolders = structure.folders.filter((f) => (f.parentFolderId || null) === folder._id)
  const requests = structure.requests.filter((r) => r.folderId === folder._id)

  const rename = () => tree.ask.prompt({
    title: 'Rename folder', label: 'Name', initial: folder.name,
    submit: async (name) => { await folderApi.update(folder._id, { name }); await tree.reload(collectionId) },
  })
  const remove = () => tree.ask.confirm({
    title: 'Delete folder', message: `Delete “${folder.name}” and the requests inside it?`,
    submit: async () => { await folderApi.remove(folder._id); await tree.reload(collectionId) },
  })

  return (
    <div>
      <div onClick={() => tree.toggle(folder._id)} style={{ paddingLeft: 10 + depth * 14 }} className="group flex cursor-pointer items-center gap-1.5 py-1 pr-1 text-sm hover:bg-white/5">
        <Icon name="chevron" className={`w-3 h-3 shrink-0 text-muted transition ${isOpen ? 'rotate-90' : ''}`} />
        <Icon name="folder" className="w-3.5 h-3.5 shrink-0 text-muted" />
        <span className="min-w-0 flex-1 truncate">{folder.name}</span>
        <span className="opacity-0 focus-within:opacity-100 group-hover:opacity-100">
          <Menu items={[
            { label: 'Add request', icon: 'plus', onClick: () => tree.newRequest(collectionId, folder._id) },
            { label: 'Add subfolder', icon: 'folder', onClick: () => tree.newFolder(collectionId, folder._id) },
            { label: 'Rename', icon: 'edit', onClick: rename },
            { label: 'Move into folder…', icon: 'folder', onClick: () => tree.ask.move({ item: { type: 'folder', ...folder }, collectionId }) },
            { label: 'Delete', icon: 'trash', danger: true, onClick: remove },
          ]} />
        </span>
      </div>
      {isOpen && <>
        {subFolders.map((f) => <FolderNode key={f._id} folder={f} structure={structure} depth={depth + 1} collectionId={collectionId} tree={tree} />)}
        {requests.map((r) => <RequestNode key={r._id} request={r} depth={depth + 1} collectionId={collectionId} tree={tree} />)}
        {!subFolders.length && !requests.length && <div style={{ paddingLeft: 36 + depth * 14 }} className="py-1 text-xs text-muted">Empty folder</div>}
      </>}
    </div>
  )
}
