import { Button } from '../common/Button'
import { Icon } from '../common/Icon'
import { inputCls } from '../common/inputStyles'
import {
  OPERATORS, OPERATORS_FOR, TARGETS, VALUE_TYPES, createTest, describeTest,
  needsField, needsValue, parseValue, testError, valueType,
} from '../../services/test.service'

const PRESETS = [
  ['Status is 200', {}],
  ['Faster than 1s', { target: 'responseTime', operator: 'lessThan', expected: '1000' }],
  ['JSON content type', { target: 'header', field: 'content-type', operator: 'contains', expected: 'application/json' }],
  ['Body field exists', { target: 'responseBody', field: 'data.id', operator: 'exists', expected: '' }],
]

const cls = `${inputCls} !w-auto`

export default function TestsEditor({ tests, onChange }) {
  const update = (id, patch) => onChange(tests.map((t) => (t.id === id ? { ...t, ...patch } : t)))

  const setTarget = (test, target) => {
    const operator = OPERATORS_FOR[target].includes(test.operator) ? test.operator : OPERATORS_FOR[target][0]
    update(test.id, { target, operator, field: '', expected: '' })
  }
  const setOperator = (test, operator) => {
    const expected = operator === 'typeOf' ? 'string' : test.operator === 'typeOf' ? '' : test.expected
    update(test.id, { operator, expected })
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={() => onChange([...tests, createTest()])}><Icon name="plus" />Add test</Button>
        <span className="text-xs text-muted">Quick add:</span>
        {PRESETS.map(([label, preset]) => (
          <button key={label} onClick={() => onChange([...tests, createTest(preset)])}
            className="rounded-full border border-line px-2.5 py-1 text-xs text-muted hover:border-accent hover:text-ink">{label}</button>
        ))}
      </div>

      {tests.length === 0 && <p className="text-sm text-muted">No tests yet. Add one, then press Send to check the response. Save the request to keep its tests.</p>}

      {tests.map((test, index) => {
        const error = test.enabled ? testError(test) : null
        return (
          <div key={test.id} className={`rounded-lg border border-line p-2 ${test.enabled ? '' : 'opacity-50'}`}>
            <div className="flex items-center gap-2">
              <input type="checkbox" checked={test.enabled} aria-label={`Enable test ${index + 1}`} onChange={(e) => update(test.id, { enabled: e.target.checked })} />
              <input value={test.name} onChange={(e) => update(test.id, { name: e.target.value })} placeholder={describeTest(test)} aria-label="Test name"
                className="min-w-0 flex-1 bg-transparent px-1 text-[13px] outline-none" />
              <button onClick={() => onChange(tests.filter((t) => t.id !== test.id))} aria-label="Delete test" className="text-muted hover:text-red-400"><Icon name="trash" className="h-3.5 w-3.5" /></button>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-2">
              <select aria-label="Check" value={test.target} onChange={(e) => setTarget(test, e.target.value)} className={cls}>
                {Object.entries(TARGETS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
              {needsField(test.target) && (
                <input value={test.field} onChange={(e) => update(test.id, { field: e.target.value })} spellCheck={false} aria-label="Field"
                  placeholder={test.target === 'header' ? 'content-type' : 'data.items.0.id (empty = whole body)'}
                  className={`${inputCls} !w-64 font-mono`} />
              )}
              <select aria-label="Condition" value={test.operator} onChange={(e) => setOperator(test, e.target.value)} className={cls}>
                {[...new Set([...OPERATORS_FOR[test.target], test.operator])].map((op) => <option key={op} value={op}>{OPERATORS[op]}</option>)}
              </select>
              {test.operator === 'typeOf' ? (
                <select aria-label="Expected type" value={test.expected} onChange={(e) => update(test.id, { expected: e.target.value })} className={cls}>
                  {VALUE_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
                </select>
              ) : needsValue(test.operator) && (
                <input value={test.expected} onChange={(e) => update(test.id, { expected: e.target.value })} spellCheck={false} aria-label="Expected value"
                  placeholder="Expected value" className={`${inputCls} !w-44 font-mono`} />
              )}
              {test.target === 'responseBody' && needsValue(test.operator) && test.operator !== 'typeOf' && test.expected.trim() && (
                <span title='Wrap in quotes to force a string, e.g. "200"' className="rounded bg-panel2 px-1.5 py-0.5 text-[11px] text-muted">{valueType(parseValue(test.expected))}</span>
              )}
            </div>

            {error && <p className="mt-1.5 text-xs text-amber-300">{error}</p>}
          </div>
        )
      })}
    </div>
  )
}
