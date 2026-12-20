// backend: routes/enviroment.routes.js  ->  /api/v1/environments
import { http } from './httpClient'

export const environmentApi = {
  getAll: () => http('/environments/get-all'),
  create: (name) => http('/environments/create', { method: 'POST', body: { name } }),
  remove: (environmentId) => http(`/environments/delete/${environmentId}`, { method: 'DELETE' }),
  addVariable: (environmentId, body) => http(`/environments/add-variable/${environmentId}`, { method: 'POST', body }),
  updateVariable: (environmentId, variableId, body) => http(`/environments/update-variable/${environmentId}/${variableId}`, { method: 'PATCH', body }),
  revealVariable: (environmentId, variableId) => http(`/environments/show-sensitive-variable/${environmentId}/${variableId}`),
  removeVariable: (environmentId, variableId) => http(`/environments/delete-variable/${environmentId}/${variableId}`, { method: 'DELETE' }),
}
