// "No environment" picker in the top bar. The chosen environment resolves {{variables}} in the URL.
import { Icon } from '../common/Icon'
import { useEnvironments } from '../../hooks/useEnvironments'

export default function EnvironmentSelect() {
  const { environments, activeId, setActiveId } = useEnvironments()
  return (
    <label className="flex items-center gap-2 rounded-lg border border-line bg-bg px-2.5 py-1 text-sm" title="Environment used to resolve {{variables}}">
      <Icon name="env" className="w-3.5 h-3.5 text-muted" />
      <select value={activeId || ''} onChange={(e) => setActiveId(e.target.value)} className="max-w-40 cursor-pointer bg-transparent outline-none">
        <option value="">No environment</option>
        {(environments || []).map((env) => <option key={env._id} value={env._id}>{env.name}</option>)}
      </select>
    </label>
  )
}
