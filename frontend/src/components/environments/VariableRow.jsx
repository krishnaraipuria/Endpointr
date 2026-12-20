// One variable in the table: toggle enabled / secret, edit key or value, reveal, delete.
// Secret values come back masked ("********"); you only send a value when you type a new one.
import { useState } from 'react'
import { environmentApi } from '../../api'
import { Button } from '../common/Button'
import { Icon } from '../common/Icon'
import { useToast } from '../../hooks/useToast'

export default function VariableRow({ environment, variable, onEnvironmentChange }) {
  const toast = useToast()
  const [key, setKey] = useState(variable.key)
  const [value, setValue] = useState(null) // null = value not touched
  const [shown, setShown] = useState(false)
  const [busy, setBusy] = useState(false)

  const masked = variable.sensitive && value === null && !shown
  const changed = key !== variable.key || value !== null

  const update = async (body) => {
    setBusy(true)
    try {
      onEnvironmentChange(await environmentApi.updateVariable(environment._id, variable._id, body))
      setValue(null)
      setShown(false)
    } catch (e) { toast(e.message, 'err') } finally { setBusy(false) }
  }

  const toggleReveal = async () => {
    if (shown) { setShown(false); if (variable.sensitive) setValue(null); return }
    if (variable.sensitive && value === null) {
      try { setValue((await environmentApi.revealVariable(environment._id, variable._id)).value) } catch (e) { return toast(e.message, 'err') }
    }
    setShown(true)
  }

  const remove = async () => {
    try { onEnvironmentChange(await environmentApi.removeVariable(environment._id, variable._id)) } catch (e) { toast(e.message, 'err') }
  }

  return (
    <tr className="border-t border-line/70">
      <td className="p-2 text-center"><input type="checkbox" checked={variable.enabled} disabled={busy} onChange={(e) => update({ enabled: e.target.checked })} className="h-3.5 w-3.5 accent-blue-500" title="Enabled" /></td>
      <td><input value={key} onChange={(e) => setKey(e.target.value)} className="w-full bg-transparent px-2 py-2 font-mono text-[13px] outline-none" /></td>
      <td className="border-l border-line/70">
        <div className="flex items-center">
          <input type={masked ? 'password' : 'text'} value={masked ? '' : value ?? variable.value} placeholder={masked ? '•••••••• (secret)' : ''}
            onChange={(e) => setValue(e.target.value)} className="w-full bg-transparent px-2 py-2 font-mono text-[13px] outline-none" />
          {variable.sensitive && <button onClick={toggleReveal} title={shown ? 'Hide' : 'Reveal'} className="px-2 text-muted hover:text-ink"><Icon name={shown ? 'eyeOff' : 'eye'} /></button>}
        </div>
      </td>
      <td className="p-2 text-center"><input type="checkbox" checked={variable.sensitive} disabled={busy} onChange={(e) => update({ sensitive: e.target.checked })} className="h-3.5 w-3.5 accent-blue-500" title="Secret (masked)" /></td>
      <td className="whitespace-nowrap p-2 text-right">
        {changed && <Button variant="primary" loading={busy} className="!px-2.5 !py-1 !text-xs" onClick={() => update({ ...(key !== variable.key && { key }), ...(value !== null && { value }) })}>Save</Button>}
        <button onClick={remove} className="ml-1 p-1 text-muted hover:text-red-400"><Icon name="trash" className="w-3.5 h-3.5" /></button>
      </td>
    </tr>
  )
}
