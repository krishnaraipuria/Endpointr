// Top half of the workspace: name + Save, URL bar, and the Params / Authorization / Headers / Body tabs.
import { useState } from 'react'
import { Button } from '../common/Button'
import { Icon } from '../common/Icon'
import AuthEditor from './AuthEditor'
import BodyEditor from './BodyEditor'
import KeyValueEditor from './KeyValueEditor'
import UrlBar from './UrlBar'

const countEnabled = (rows) => rows.filter((row) => row.enabled && row.key.trim()).length

export default function RequestBuilder({ tab, onChange, onSend, onSave, onRevealAuth }) {
  const [section, setSection] = useState('params')

  const sections = [
    ['params', 'Params', countEnabled(tab.params)],
    ['auth', 'Authorization', tab.auth.type !== 'none' ? '•' : 0],
    ['headers', 'Headers', countEnabled(tab.headers)],
    ['body', 'Body', tab.bodyText.trim() ? '•' : 0],
  ]

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex items-center justify-between gap-3 px-4 pt-3">
        <div className="flex min-w-0 items-center gap-2 text-sm">
          <span className="rounded bg-brand/10 px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-brand2">HTTP</span>
          <input value={tab.name} onChange={(e) => onChange({ name: e.target.value })} className="min-w-0 max-w-72 truncate rounded bg-transparent px-1 font-medium outline-none hover:bg-white/5 focus:bg-white/5" />
          <span className="text-xs text-muted">{tab.requestId ? 'saved' : 'not saved'}</span>
        </div>
        <Button onClick={onSave} className="!py-1.5"><Icon name="save" />Save</Button>
      </div>

      <UrlBar tab={tab} onChange={onChange} onSend={onSend} />

      <div className="mt-3 flex gap-1 border-b border-line px-4 text-sm">
        {sections.map(([key, label, count]) => (
          <button key={key} onClick={() => setSection(key)}
            className={`-mb-px border-b-2 px-3 py-2 ${section === key ? 'border-accent text-ink' : 'border-transparent text-muted hover:text-ink'}`}>
            {label}{count ? <span className="ml-1.5 text-xs text-emerald-400">{count === '•' ? '●' : `(${count})`}</span> : null}
          </button>
        ))}
      </div>

      <div className="min-h-0 flex-1 overflow-auto p-4">
        {section === 'params' && <>
          <p className="mb-2 text-xs text-muted">Query params are appended to the URL when you send.</p>
          <KeyValueEditor rows={tab.params} onChange={(params) => onChange({ params })} />
        </>}
        {section === 'auth' && <AuthEditor auth={tab.auth} onChange={(auth) => onChange({ auth })} canReveal={Boolean(tab.requestId && tab.collectionId)} onReveal={onRevealAuth} />}
        {section === 'headers' && <KeyValueEditor rows={tab.headers} onChange={(headers) => onChange({ headers })} />}
        {section === 'body' && <BodyEditor value={tab.bodyText} onChange={(bodyText) => onChange({ bodyText })} />}
      </div>
    </div>
  )
}
