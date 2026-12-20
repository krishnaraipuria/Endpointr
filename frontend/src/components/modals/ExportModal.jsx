// Download a collection as Postman Collection v2.1 JSON.
import { useEffect, useState } from 'react'
import { environmentApi, importExportApi } from '../../api'
import { Button } from '../common/Button'
import { Icon } from '../common/Icon'
import { inputCls } from '../common/inputStyles'
import { Modal } from '../common/Modal'
import { useToast } from '../../hooks/useToast'
import { downloadJson } from '../../utils/file.utils'

export default function ExportModal({ collection, onClose }) {
  const toast = useToast()
  const [environments, setEnvironments] = useState([])
  const [environmentId, setEnvironmentId] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => { environmentApi.getAll().then(setEnvironments).catch(() => {}) }, [])

  const runExport = async () => {
    setBusy(true)
    try {
      const data = await importExportApi.exportCollection(collection._id, environmentId || undefined)
      downloadJson(data, `${collection.name.replace(/[^\w-]+/g, '_')}.postman_collection.json`)
      onClose()
    } catch (e) { toast(e.message, 'err') } finally { setBusy(false) }
  }

  return (
    <Modal title={`Export “${collection.name}”`} onClose={onClose}>
      <p className="text-sm text-muted">Downloads a Postman Collection v2.1 JSON file. For safety, credentials are left out of the file unless they are <code className="font-mono text-xs text-brand2">{'{{variables}}'}</code>.</p>
      <label className="mt-4 block"><span className="mb-1.5 block text-xs text-muted">Include variables from environment (optional)</span>
        <select value={environmentId} onChange={(e) => setEnvironmentId(e.target.value)} className={inputCls}>
          <option value="">None</option>
          {environments.map((env) => <option key={env._id} value={env._id}>{env.name}</option>)}
        </select>
      </label>
      <div className="mt-5 flex justify-end gap-2"><Button onClick={onClose}>Cancel</Button><Button variant="primary" loading={busy} onClick={runExport}><Icon name="export" />Export</Button></div>
    </Modal>
  )
}
