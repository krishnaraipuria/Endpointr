// backend: routes/requests.routes.js  ->  /api/v1/requests   (saved requests)
import { http } from './httpClient'

export const requestsApi = {
  get: (collectionId, requestId) => http(`/requests/get/${collectionId}/${requestId}`), // auth comes back masked
  add: (collectionId, body) => http(`/requests/add/${collectionId}`, { method: 'POST', body }),
  addToFolder: (collectionId, folderId, body) => http(`/requests/add/${collectionId}/${folderId}`, { method: 'POST', body }),
  update: (collectionId, requestId, body) => http(`/requests/update/${collectionId}/${requestId}`, { method: 'PATCH', body }),
  remove: (collectionId, requestId) => http(`/requests/delete/${collectionId}/${requestId}`, { method: 'DELETE' }),
  revealAuth: (collectionId, requestId) => http(`/requests/reveal-auth/${collectionId}/${requestId}`), // clear-text credentials
}
