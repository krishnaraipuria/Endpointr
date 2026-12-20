// Full-width view for the "Environments" section: list on the left, variables on the right.
import { useState } from 'react'
import { Button } from '../common/Button'
import { ConfirmModal } from '../common/ConfirmModal'
import { EmptyState } from '../common/EmptyState'
import { Icon } from '../common/Icon'
import { PromptModal } from '../common/PromptModal'
import { Spinner } from '../common/Spinner'
import { useEnvironments } from '../../hooks/useEnvironments'
import { useToast } from '../../hooks/useToast'
import AddVariableForm from './AddVariableForm'
import VariableRow from './VariableRow'

export default function EnvironmentsView() {
  const toast = useToast()
  const { environments, activeId, setActiveId, createEnvironment, removeEnvironment, replaceEnvironment } = useEnvironments()
  const [selectedId, setSelectedId] = useState(null)
  const [modal, setModal] = useState(null) // 'create' | 'delete'

  if (!environments) return <div className="grid h-full place-items-center text-muted"><Spinner className="w-6 h-6" /></div>

  const environment = environments.find((e) => e._id === selectedId) || environments.find((e) => e._id === activeId) || environments[0]
  const isActive = environment && environment._id === activeId

  return (
    <div className="grid h-full min-h-0 grid-cols-[240px_1fr]">
      <div className="flex min-h-0 flex-col border-r border-line">
        <div className="flex items-center justify-between p-3">
          <span className="text-xs font-medium uppercase tracking-wider text-muted">Environments</span>
          <button onClick={() => setModal('create')} className="rounded-lg border border-line p-1.5 text-muted hover:bg-panel2 hover:text-ink"><Icon name="plus" /></button>
        </div>
        <div className="min-h-0 flex-1 overflow-auto">
          {environments.length === 0 && <EmptyState>No environments yet.</EmptyState>}
          {environments.map((e) => (
            <button key={e._id} onClick={() => setSelectedId(e._id)}
              className={`flex w-full items-center justify-between px-3 py-2.5 text-left text-sm hover:bg-white/5 ${environment?._id === e._id ? 'bg-white/[0.07] shadow-[inset_2px_0_0_var(--color-accent)]' : ''}`}>
              <span className="flex min-w-0 items-center gap-2">
                {e._id === activeId && <i className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" title="Active environment" />}
                <span className="truncate">{e.name}</span>
              </span>
              <span className="text-xs text-muted">{e.variables.length}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="min-h-0 overflow-auto p-6">
        {!environment ? (
          <EmptyState><Icon name="env" className="mx-auto mb-3 h-8 w-8 opacity-40" />Create an environment to store reusable variables.</EmptyState>
        ) : (
          <div className="mx-auto max-w-3xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-semibold">{environment.name}</h2>
              <div className="flex gap-2">
                {isActive
                  ? <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/10 px-3 py-2 text-sm text-emerald-400 ring-1 ring-emerald-500/20"><Icon name="check" className="w-3.5 h-3.5" />Active</span>
                  : <Button variant="primary" onClick={() => setActiveId(environment._id)}>Use this environment</Button>}
                <Button variant="danger" onClick={() => setModal('delete')}><Icon name="trash" />Delete</Button>
              </div>
            </div>
            <p className="mt-2 text-sm text-muted">
              Use <code className="rounded bg-panel2 px-1.5 py-0.5 font-mono text-xs text-brand2">{'{{name}}'}</code> in a request URL. Only <b className="text-ink">enabled</b> variables of the <b className="text-ink">active</b> environment (picker in the top bar) are used. Values are encrypted at rest; secret ones are masked.
            </p>

            <div className="mt-5 overflow-hidden rounded-xl border border-line">
              <table className="w-full text-sm">
                <thead className="bg-panel2 text-left text-xs text-muted">
                  <tr><th className="w-12 p-2 text-center font-medium">On</th><th className="p-2 font-medium">Variable</th><th className="border-l border-line p-2 font-medium">Value</th><th className="w-20 p-2 text-center font-medium">Secret</th><th className="w-24" /></tr>
                </thead>
                <tbody>
                  {environment.variables.map((v) => (
                    <VariableRow key={v._id + v.key + v.sensitive} environment={environment} variable={v} onEnvironmentChange={replaceEnvironment} />
                  ))}
                </tbody>
              </table>
              {environment.variables.length === 0 && <div className="py-6 text-center text-sm text-muted">No variables yet.</div>}
            </div>
            <AddVariableForm environment={environment} onEnvironmentChange={replaceEnvironment} />
          </div>
        )}
      </div>

      {modal === 'create' && (
        <PromptModal title="New environment" label="Name" initial="Development" confirm="Create" onClose={() => setModal(null)}
          onSubmit={async (name) => {
            try { const created = await createEnvironment(name); setSelectedId(created._id); if (!activeId) setActiveId(created._id) } catch (e) { toast(e.message, 'err'); throw e }
          }} />
      )}
      {modal === 'delete' && environment && (
        <ConfirmModal title="Delete environment" message={`Delete “${environment.name}” and all its variables?`} onClose={() => setModal(null)}
          onConfirm={async () => { try { await removeEnvironment(environment._id); setSelectedId(null) } catch (e) { toast(e.message, 'err'); throw e } }} />
      )}
    </div>
  )
}
