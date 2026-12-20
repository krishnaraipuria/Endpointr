// backend: routes/request.routes.js  ->  /api/v1/request
import { http } from './httpClient'

export const requestApi = {
  // body: { method, url, headers, params, body, auth, requestId?, useSavedAuth?, enviromentId? }
  // returns { status, statusText, url, headers, data, responseTime }
  execute: (payload) => http('/request/execute', { method: 'POST', body: payload }),
}
