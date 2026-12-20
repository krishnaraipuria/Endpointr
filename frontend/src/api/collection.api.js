// backend: routes/collection.routes.js  ->  /api/v1/collections
import { http } from './httpClient'

export const collectionApi = {
  getAll: () => http('/collections/get'),
  create: (body) => http('/collections/create', { method: 'POST', body }),
  update: (id, body) => http(`/collections/update/${id}`, { method: 'PATCH', body }),
  remove: (id) => http(`/collections/delete/${id}`, { method: 'DELETE' }),
}
