// One saved request row in the collections tree.
import { folderApi, requestsApi } from '../../api'
import { Menu } from '../common/Menu'
import { useToast } from '../../hooks/useToast'
import { methodColor, methodShort } from '../../utils/http.utils'

export default function RequestNode({ request, depth, collectionId, tree }) {
  const toast = useToast()
  const isActive = tree.activeRequestId === request._id

  const rename = () => tree.ask.prompt({
    title: 'Rename request', label: 'Name', initial: request.name,
    submit: async (name) => {
      await requestsApi.update(collectionId, request._id, { name })
      tree.onRequestRenamed(request._id, name)
      await tree.reload(collectionId)
    },
  })
  const duplicate = async () => {
    try { await folderApi.duplicateRequest(request._id); toast('Request duplicated'); await tree.reload(collectionId) } catch (e) { toast(e.message, 'err') }
  }
  const remove = () => tree.ask.confirm({
    title: 'Delete request', message: `Delete “${request.name}”?`,
    submit: async () => {
      await requestsApi.remove(collectionId, request._id)
      tree.onRequestRemoved(request._id)
      await tree.reload(collectionId)
    },
  })

  return (
    <div onClick={() => tree.openRequest(request)} style={{ paddingLeft: 10 + depth * 14 }}
      className={`group flex cursor-pointer items-center gap-2 py-1 pr-1 text-sm hover:bg-white/5 ${isActive ? 'bg-white/[0.07] shadow-[inset_2px_0_0_var(--color-accent)]' : ''}`}>
      <span className={`w-9 shrink-0 text-[10px] font-bold ${methodColor(request.method)}`}>{methodShort(request.method)}</span>
      <span className="min-w-0 flex-1 truncate">{request.name}</span>
      <span className="opacity-0 focus-within:opacity-100 group-hover:opacity-100">
        <Menu items={[
          { label: 'Rename', icon: 'edit', onClick: rename },
          { label: 'Duplicate', icon: 'copy', onClick: duplicate },
          { label: 'Move to folder…', icon: 'folder', onClick: () => tree.ask.move({ item: { type: 'request', ...request }, collectionId }) },
          { label: 'Delete', icon: 'trash', danger: true, onClick: remove },
        ]} />
      </span>
    </div>
  )
}
