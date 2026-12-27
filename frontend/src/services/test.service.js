import { uid } from '../utils/id.utils'

export const TARGETS = {
  statusCode: 'Status code',
  statusText: 'Status text',
  responseTime: 'Response time (ms)',
  responseBody: 'Response body',
  header: 'Response header',
}

export const OPERATORS = {
  equals: 'equals',
  notEquals: 'does not equal',
  greaterThan: 'is greater than',
  greaterThanOrEqual: 'is at least',
  lessThan: 'is less than',
  lessThanOrEqual: 'is at most',
  contains: 'contains',
  exists: 'exists',
  notExists: 'does not exist',
  typeOf: 'has type',
}

const NUMERIC = ['equals', 'notEquals', 'lessThan', 'lessThanOrEqual', 'greaterThan', 'greaterThanOrEqual']
export const OPERATORS_FOR = {
  statusCode: NUMERIC,
  responseTime: NUMERIC,
  statusText: ['equals', 'notEquals', 'contains'],
  header: ['equals', 'notEquals', 'contains', 'exists', 'notExists'],
  responseBody: Object.keys(OPERATORS),
}

export const VALUE_TYPES = ['string', 'number', 'boolean', 'object', 'array', 'null']
export const needsValue = (operator) => operator !== 'exists' && operator !== 'notExists'
export const needsField = (target) => target === 'responseBody' || target === 'header'
const isNumericTarget = (target) => target === 'statusCode' || target === 'responseTime'

export const createTest = (patch = {}) => ({
  id: uid(), name: '', target: 'statusCode', field: '', operator: 'equals', expected: '200', enabled: true, ...patch,
})

export const parseValue = (text) => {
  try { return JSON.parse(text) } catch { return text }
}

export const valueType = (value) => (Array.isArray(value) ? 'array' : value === null ? 'null' : typeof value)

export const describeTest = (test) => {
  const subject = needsField(test.target) ? `${TARGETS[test.target]} ${test.field || ''}`.trim() : TARGETS[test.target]
  const value = needsValue(test.operator) ? ` ${test.expected ?? JSON.stringify(test.expectedValue) ?? ''}` : ''
  return `${subject} ${OPERATORS[test.operator]}${value}`
}

const expectedFor = ({ target, operator, expected }) => {
  if (!needsValue(operator)) return undefined
  if (operator === 'typeOf') return expected
  if (isNumericTarget(target)) return expected.trim() === '' ? null : Number(expected)
  if (target === 'responseBody') return parseValue(expected)
  return expected // header and status text are always strings;
}

export const testError = (test) => {
  if (test.target === 'header' && !test.field.trim()) return 'Enter a header name'
  if (!needsValue(test.operator)) return null
  if (test.expected.trim() === '') return 'Enter an expected value'
  if (isNumericTarget(test.target) && !Number.isFinite(Number(test.expected))) return 'Expected value must be a number'
  const value = expectedFor(test)
  if (test.target === 'responseBody' && value !== null && typeof value === 'object') {
    return 'Objects and arrays cannot be compared. Check a single field instead'
  }
  return null
}

export const testsToApi = (tests) => {
  const used = new Set()
  return tests.map((test, index) => {
    const error = test.enabled && testError(test)
    if (error) throw new Error(`Test ${index + 1}: ${error}.`)
    const base = (test.name.trim() || describeTest(test)).replace(/^\$+/, '')
    let name = base
    for (let n = 2; used.has(name); n += 1) name = `${base} (${n})`
    used.add(name)
    return {
      name,
      target: test.target,
      field: needsField(test.target) ? test.field.trim() || null : null,
      operator: test.operator,
      expectedValue: expectedFor(test),
      enabled: test.enabled,
    }
  })
}

const toText = (value, target) => {
  if (value === undefined) return ''
  if (typeof value !== 'string') return JSON.stringify(value)
  return target === 'responseBody' && parseValue(value) !== value ? JSON.stringify(value) : value
}

export const testsFromApi = (tests) =>
  (tests || []).map((t) => createTest({
    name: t.name || '',
    target: t.target,
    field: t.field || '',
    operator: t.operator || 'equals',
    expected: toText(t.expectedValue, t.operator === 'typeOf' ? 'typeOf' : t.target),
    enabled: t.enabled !== false,
  }))

export const summarizeResults = (results) => {
  if (!results) return null
  const values = Object.values(results)
  const passed = values.filter((v) => v === true).length
  const failed = values.filter((v) => v === false).length
  return { passed, failed, run: passed + failed, skipped: values.length - passed - failed }
}

export const actualValue = (test, response) => {
  if (test.target === 'statusCode') return response.status
  if (test.target === 'statusText') return response.statusText
  if (test.target === 'responseTime') return response.responseTime
  if (test.target === 'header') return response.headers?.[test.field?.toLowerCase()]
  let body = response.data
  if (typeof body !== 'object') {
    try { body = JSON.parse(body) } catch { return undefined }
  }
  if (!test.field) return body
  return test.field.split('.').reduce((v, key) => (v != null && Object.hasOwn(v, key) ? v[key] : undefined), body)
}
