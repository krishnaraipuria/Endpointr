// backend: routes/folders.routes.js  ->  /api/v1/folders
import { http } from './httpClient'

export const folderApi = {
  structure: (collectionId) => http(`/folders/collection-structure/${collectionId}`), // { collection, folders, requests }
  create: (collectionId, body) => http(`/folders/createfolder/${collectionId}`, { method: 'POST', body }),
  update: (folderId, body) => http(`/folders/folder/${folderId}`, { method: 'PATCH', body }),
  remove: (folderId) => http(`/folders/folder/${folderId}`, { method: 'DELETE' }),
  moveRequest: (requestId, folderId) => http(`/folders/move/${requestId}/${folderId}`, { method: 'PUT' }),
  moveFolder: (folderId, targetFolderId) => http(`/folders/move-folder/${folderId}/${targetFolderId}`, { method: 'PUT' }),
  duplicateRequest: (requestId) => http(`/folders/duplicate-request/${requestId}`, { method: 'POST' }),
}
