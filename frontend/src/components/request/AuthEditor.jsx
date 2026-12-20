// "Authorization" tab: none / bearer / basic / API key.
import { inputCls } from '../common/inputStyles'
import { AUTH_TYPES } from '../../constants/app.constants'
import SecretField from './SecretField'

const Row = ({ label, children }) => (
  <label className="grid items-center gap-3 sm:grid-cols-[130px_1fr]"><span className="text-sm text-muted">{label}</span>{children}</label>
)

export default function AuthEditor({ auth, onChange, canReveal, onReveal }) {
  const setType = (type) => onChange({ ...auth, type })
  const setField = (group, field, value) => onChange({ ...auth, [group]: { ...auth[group], [field]: value } })
  const secret = (group, field, placeholder) => (
    <SecretField value={auth[group][field]} placeholder={placeholder} canReveal={canReveal} onReveal={onReveal}
      onChange={(value) => setField(group, field, value)} />
  )

  return (
    <div className="max-w-xl space-y-4">
      <Row label="Auth type">
        <select value={auth.type} onChange={(e) => setType(e.target.value)} className={inputCls}>
          {AUTH_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
      </Row>

      {auth.type === 'bearer' && <Row label="Token">{secret('bearer', 'token', 'eyJhbGciOi…')}</Row>}

      {auth.type === 'basic' && <>
        <Row label="Username">{secret('basic', 'username')}</Row>
        <Row label="Password">{secret('basic', 'password')}</Row>
      </>}

      {auth.type === 'apikey' && <>
        <Row label="Key"><input value={auth.apikey.key} onChange={(e) => setField('apikey', 'key', e.target.value)} className={`${inputCls} font-mono`} placeholder="X-API-Key" /></Row>
        <Row label="Value">{secret('apikey', 'value')}</Row>
        <Row label="Add to">
          <select value={auth.apikey.addTo} onChange={(e) => setField('apikey', 'addTo', e.target.value)} className={inputCls}>
            <option value="header">Header</option><option value="query">Query params</option>
          </select>
        </Row>
      </>}

      {auth.type === 'none'
        ? <p className="text-sm text-muted">This request does not use any authorization.</p>
        : <p className="text-xs text-muted">Credentials are encrypted when you save the request and shown masked afterwards. {canReveal ? 'Click the eye to reveal them.' : 'Save the request to store them securely.'}</p>}
    </div>
  )
}
