import { useState } from 'react'
import { environmentApi } from '../../api'
import { Button } from '../common/Button'
import { Icon } from '../common/Icon'
import { inputCls } from '../common/inputStyles'
import { useToast } from '../../hooks/useToast'

const EMPTY = { key: '', value: '', sensitive: true, enabled: true }

export default function AddVariableForm({ environment, onEnvironmentChange }) {
  const toast = useToast()
  const [form, setForm] = useState(EMPTY)
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    try {
      onEnvironmentChange(await environmentApi.addVariable(environment._id, form))
      setForm(EMPTY)
    } catch (err) { toast(err.message, 'err') } finally { setBusy(false) }
  }

  return (
    <form onSubmit={submit} className="mt-4 grid items-end gap-2 rounded-xl border border-line bg-panel p-3 sm:grid-cols-[1fr_1.4fr_auto_auto_auto]">
      <label><span className="mb-1 block text-xs text-muted">Variable</span><input required value={form.key} onChange={(e) => setForm({ ...form, key: e.target.value })} className={`${inputCls} font-mono`} placeholder="baseUrl" /></label>
      <label><span className="mb-1 block text-xs text-muted">Value</span><input required value={form.value} onChange={(e) => setForm({ ...form, value: e.target.value })} className={`${inputCls} font-mono`} placeholder="https://api.example.com" /></label>
      <label className="flex items-center gap-1.5 pb-2 text-xs text-muted"><input type="checkbox" checked={form.enabled} onChange={(e) => setForm({ ...form, enabled: e.target.checked })} className="accent-blue-500" />Enabled</label>
      <label className="flex items-center gap-1.5 pb-2 text-xs text-muted"><input type="checkbox" checked={form.sensitive} onChange={(e) => setForm({ ...form, sensitive: e.target.checked })} className="accent-blue-500" />Secret</label>
      <Button variant="primary" type="submit" loading={busy}><Icon name="plus" />Add</Button>
    </form>
  )
}
