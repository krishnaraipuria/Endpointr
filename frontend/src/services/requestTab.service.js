// Everything about turning a request "tab" into API payloads and back.

import { uid } from '../utils/id.utils'
import { emptyRow, objectFromRows, rowsFromObject } from './keyValue.service'
import { defaultAuth, normalizeAuth } from './requestAuth.service'
import { testsFromApi, testsToApi } from './test.service'

export const createTab = (patch = {}) => ({
  id: uid(),
  name: 'Untitled Request',
  method: 'GET',
  url: '',
  params: [emptyRow()],
  headers: [emptyRow()],
  bodyText: '',
  auth: defaultAuth(),
  tests: [],
  requestId: null,
  collectionId: null,
  folderId: null,
  dirty: false,
  loading: false,
  response: null,
  error: null,
  ...patch,
})

const bodyToText = (body) =>
  body === null || body === undefined ? '' : typeof body === 'string' ? body : JSON.stringify(body, null, 2)


export const tabFromSavedRequest = (request) =>
  createTab({
    name: request.name || 'Untitled Request',
    method: request.method || 'GET',
    url: request.url || '',
    params: rowsFromObject(request.params),
    headers: rowsFromObject(request.headers),
    bodyText: bodyToText(request.body),
    auth: normalizeAuth(request.auth),
    tests: testsFromApi(request.tests),
    requestId: request._id,
    collectionId: request.collectionId,
    folderId: request.folderId || null,
  })

// A history entry: shows the stored response straight away.
export const tabFromHistory = (entry) =>
  createTab({
    name: `${entry.method} ${entry.url.replace(/^https?:\/\//, '').slice(0, 28)}`,
    method: entry.method,
    url: entry.url,
    params: rowsFromObject(entry.sendData?.params),
    headers: rowsFromObject(entry.sendData?.headers),
    bodyText: bodyToText(entry.sendData?.body),
    response: {
      status: entry.statusCode,
      statusText: '',
      headers: {},
      data: entry.responseData,
      responseTime: entry.timeTaken,
      testResults: entry.testResults,
    },
  })

// The backend JSON.stringify()s the body, so we parse the editor text first.
const parseJsonBody = (text) => {
  if (!text.trim()) return null
  try {
    return JSON.parse(text)
  } catch {
    throw new Error('Body is not valid JSON. Endpointr currently sends JSON bodies only.')
  }
}

// POST /request/execute
export function buildExecutePayload(tab, environmentId) {
  const useSavedAuth = Boolean(tab.requestId) && tab.auth.type !== 'none'
  return {
    method: tab.method,
    url: tab.url.trim(),
    headers: objectFromRows(tab.headers),
    params: objectFromRows(tab.params),
    body: parseJsonBody(tab.bodyText),
    auth: tab.auth,
    tests: testsToApi(tab.tests),
    ...(useSavedAuth && { requestId: tab.requestId, useSavedAuth: true }),
    ...(environmentId && { enviromentId: environmentId }), 
  }
}

// PATCH /requests/update/:collectionId/:requestId
export const buildSavePayload = (tab) => ({
  name: tab.name,
  method: tab.method,
  url: tab.url.trim(),
  headers: objectFromRows(tab.headers),
  params: objectFromRows(tab.params),
  body: parseJsonBody(tab.bodyText),
  auth: tab.auth,
  tests: testsToApi(tab.tests),
})
