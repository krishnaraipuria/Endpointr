// Keeps the access / refresh tokens in localStorage.
import { STORAGE_KEYS } from '../constants/app.constants'

export const getAccessToken = () => localStorage.getItem(STORAGE_KEYS.accessToken)
export const getRefreshToken = () => localStorage.getItem(STORAGE_KEYS.refreshToken)

export const saveTokens = (accessToken, refreshToken) => {
  if (accessToken) localStorage.setItem(STORAGE_KEYS.accessToken, accessToken)
  if (refreshToken) localStorage.setItem(STORAGE_KEYS.refreshToken, refreshToken)
}

export const clearTokens = () => {
  localStorage.removeItem(STORAGE_KEYS.accessToken)
  localStorage.removeItem(STORAGE_KEYS.refreshToken)
}
