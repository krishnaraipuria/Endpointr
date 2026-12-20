// backend: routes/importExport.routes.js  ->  /api/v1/import-export
import { http } from './httpClient'

export const importExportApi = {
  // returns { collection, warnings[] }
  importCollection: (jsonString) => http('/import-export/import', { method: 'POST', body: { collectionsJSON: jsonString } }),
  exportCollection: (collectionId, environmentId) => http(`/import-export/export/${collectionId}`, { query: { environmentId } }),
}
