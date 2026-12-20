// Add or edit one cookie. (SameSite is not editable here: the API's accepted values and the DB's differ.)
import { useState } from 'react'
import { cookieApi } from '../../api'
import { Button } from '../common/Button'
import { inputCls } from '../common/inputStyles'
import { Modal } from '../common/Modal'
import { useToast } from '../../hooks/useToast'

export default function CookieModal({ cookie, onDone, onClose }) {
  const toast = useToast()
  const isEdit = Boolean(cookie)
  const [form, setForm] = useState({
    name: cookie?.name || '',
    value: cookie?.value || '',
    domain: cookie?.domain || '',
    path: cookie?.path || '/',
    expiresAt: cookie?.expiresAt ? new Date(cookie.expiresAt).toISOString().slice(0, 16) : '',
    secure: Boolean(cookie?.secure),
    httpOnly: Boolean(cookie?.httpOnly),
  })
  const [busy, setBusy] = useState(false)
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    const expiresAt = form.expiresAt ? new Date(form.expiresAt).toISOString() : undefined
    const body = { ...form, domain: form.domain.trim().toLowerCase(), expiresAt }
    try {
      await (isEdit ? cookieApi.update({ ...body, expiresAt: expiresAt ?? null }) : cookieApi.add(body))
      await onDone()
      onClose()
    } catch (err) { toast(err.message, 'err') } finally { setBusy(false) }
  }

  return (
    <Modal title={isEdit ? 'Edit cookie' : 'Add cookie'} onClose={onClose}>
      <form onSubmit={submit} className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <label><span className="mb-1 block text-xs text-muted">Name</span><input required disabled={isEdit} value={form.name} onChange={set('name')} className={`${inputCls} font-mono`} /></label>
          <label><span className="mb-1 block text-xs text-muted">Domain</span><input required disabled={isEdit} value={form.domain} onChange={set('domain')} placeholder="example.com" className={`${inputCls} font-mono`} /></label>
        </div>
        <label className="block"><span className="mb-1 block text-xs text-muted">Value</span><input value={form.value} onChange={set('value')} className={`${inputCls} font-mono`} /></label>
        <div className="grid grid-cols-2 gap-3">
          <label><span className="mb-1 block text-xs text-muted">Path</span><input value={form.path} onChange={set('path')} className={`${inputCls} font-mono`} /></label>
          <label><span className="mb-1 block text-xs text-muted">Expires (optional)</span><input type="datetime-local" value={form.expiresAt} onChange={set('expiresAt')} className={inputCls} /></label>
        </div>
        <div className="flex gap-5 text-sm text-muted">
          <label className="flex items-center gap-2"><input type="checkbox" checked={form.secure} onChange={set('secure')} className="accent-blue-500" />Secure</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={form.httpOnly} onChange={set('httpOnly')} className="accent-blue-500" />HttpOnly</label>
        </div>
        <div className="flex justify-end gap-2 pt-2"><Button type="button" onClick={onClose}>Cancel</Button><Button variant="primary" type="submit" loading={busy}>{isEdit ? 'Save' : 'Add'}</Button></div>
      </form>
    </Modal>
  )
}
