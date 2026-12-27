// "Test results" view: pass / fail / skipped for the last send (or a history entry).
import { actualValue, describeTest, summarizeResults } from '../../services/test.service'

const BADGES = {
  true: ['PASS', 'bg-emerald-500/10 text-emerald-300'],
  false: ['FAIL', 'bg-red-500/10 text-red-300'],
  skip: ['SKIP', 'bg-panel2 text-muted'],
}

const show = (value) => {
  if (value === undefined) return 'not found'
  const text = JSON.stringify(value)
  return text.length > 120 ? `${text.slice(0, 120)}…` : text
}

export default function TestResults({ response }) {
  const summary = summarizeResults(response.testResults)
  // Tests were sent but the reply has no "testResults" field at all: that backend is an older build.
  if (response.sentTests?.length && response.testResults === undefined) {
    return <p className="p-4 text-sm text-amber-300">Your tests were sent, but the server returned no test results. The backend this app is connected to is running an older version: redeploy it, or point VITE_BACKEND_URL to your local server.</p>
  }
  if (!summary) return <p className="p-4 text-sm text-muted">No tests ran. Add some in the request’s Tests tab, then press Send.</p>

  return (
    <div className="p-3">
      <p className="mb-2 text-xs text-muted">{summary.passed} passed · {summary.failed} failed · {summary.skipped} skipped</p>
      <ul className="space-y-1">
        {Object.entries(response.testResults).map(([name, result]) => {
          const [label, tone] = BADGES[typeof result === 'boolean' ? result : 'skip']
          const test = response.sentTests?.find((t) => t.name === name)
          return (
            <li key={name} className="flex items-start gap-3 rounded-lg border border-line/60 px-3 py-2">
              <span className={`w-11 shrink-0 rounded text-center font-mono text-[11px] font-semibold leading-5 ${tone}`}>{label}</span>
              <div className="min-w-0">
                <div className="break-words text-[13px]">{name}</div>
                {result === false && test && (
                  <div className="break-all font-mono text-[11px] text-muted">
                    {describeTest(test) !== name && <>expected: {describeTest(test)} · </>}actual: {show(actualValue(test, response))}
                  </div>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
