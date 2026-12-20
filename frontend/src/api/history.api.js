// backend: routes/history.routes.js  ->  /api/v1/history
import { http } from './httpClient'

export const historyApi = {
  getAll: (page = 1, limit = 20) => http('/history/get', { query: { page, limit } }),
  remove: (id) => http(`/history/delete/${id}`, { method: 'DELETE' }),
  clear: () => http('/history/delete-all', { method: 'DELETE' }),
}
