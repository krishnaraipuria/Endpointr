// backend: routes/healthcheck.routes.js  ->  /api/v1/healthcheck
import { http } from './httpClient'

export const healthcheckApi = {
  check: () => http('/healthcheck'),
}
