// backend: routes/cookie.routes.js  ->  /api/v1/cookies
import { http } from './httpClient'

export const cookieApi = {
  getAll: () => http('/cookies/getAll'),
  add: (body) => http('/cookies/add', { method: 'POST', body }),
  update: (body) => http('/cookies/update', { method: 'PATCH', body }),
  removeById: (id) => http(`/cookies/deleteById/${id}`, { method: 'DELETE' }),
  removeByDomain: (domain) => http('/cookies/deleteByDomain', { method: 'DELETE', query: { domain } }),
  clear: () => http('/cookies/deleteAll', { method: 'DELETE' }),
}
