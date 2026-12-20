// backend: routes/user.routes.js  ->  /api/v1/users
import { API_BASE } from '../config/env.config'
import { http } from './httpClient'

export const userApi = {
  register: (body) => http('/users/register', { method: 'POST', body }),
  login: (body) => http('/users/login', { method: 'POST', body }),
  logout: () => http('/users/logout', { method: 'POST' }),
  googleUrl: `${API_BASE}/users/auth/google`,
}
