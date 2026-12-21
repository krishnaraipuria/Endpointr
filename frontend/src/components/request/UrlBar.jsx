import { Button } from '../common/Button'
import { Icon } from '../common/Icon'
import { HTTP_METHODS } from '../../constants/app.constants'
import { methodColor } from '../../utils/http.utils'

export default function UrlBar({ tab, onChange, onSend }) {
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSend() }} className="flex gap-2 px-4 pt-3">
      <div className="flex min-w-0 flex-1 items-stretch rounded-lg border border-line bg-bg focus-within:border-accent">
        <select aria-label="HTTP method" value={tab.method} onChange={(e) => onChange({ method: e.target.value })}
          className={`cursor-pointer rounded-l-lg border-r border-line bg-transparent px-3 text-sm font-bold outline-none ${methodColor(tab.method)}`}>
          {HTTP_METHODS.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
        <input aria-label="Request URL" value={tab.url} onChange={(e) => onChange({ url: e.target.value })} spellCheck={false}
          placeholder="Enter URL, e.g. https://api.example.com/users or {{baseUrl}}/users"
          className="min-w-0 flex-1 bg-transparent px-3 py-1.5 font-mono text-[13px] outline-none" />
      </div>
      <Button variant="accent" type="submit" loading={tab.loading} className="!px-6"><Icon name="send" />Send</Button>
    </form>
  )
}
