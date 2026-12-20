// Password-style input for credentials.
// Saved credentials arrive as "********"; the eye button asks the backend for the real value (reveal-auth).
import { useState } from 'react'
import { Icon } from '../common/Icon'
import { inputCls } from '../common/inputStyles'
import { isMasked } from '../../services/requestAuth.service'

export default function SecretField({ value, onChange, canReveal, onReveal, placeholder }) {
  const [visible, setVisible] = useState(false)
  const [busy, setBusy] = useState(false)

  const toggle = async () => {
    if (visible) return setVisible(false)
    if (isMasked(value) && canReveal) {
      setBusy(true)
      try { await onReveal() } finally { setBusy(false) }
    }
    setVisible(true)
  }

  return (
    <div className="relative">
      <input type={visible ? 'text' : 'password'} value={value} placeholder={placeholder} spellCheck={false}
        onChange={(e) => onChange(e.target.value)}
        onFocus={(e) => isMasked(value) && e.target.select()} // typing replaces the masked value
        className={`${inputCls} pr-9 font-mono`} />
      <button type="button" onClick={toggle} disabled={busy} title={visible ? 'Hide' : 'Show'}
        className="absolute right-2 top-1/2 -translate-y-1/2 text-muted hover:text-ink disabled:opacity-50">
        <Icon name={visible ? 'eyeOff' : 'eye'} />
      </button>
    </div>
  )
}
