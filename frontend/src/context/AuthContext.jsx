// Who is logged in. Restores the session on page load (also covers the Google redirect, which only sets cookies).
import { createContext, useCallback, useEffect, useMemo, useState } from 'react'
import { refreshSession, setAuthLostHandler, userApi } from '../api'
import { clearTokens, getAccessToken, saveTokens } from '../services/token.service'
import { decodeJwt } from '../utils/jwt.utils'

export const AuthContext = createContext(null)

const userFromToken = (token) => {
  const payload = token && decodeJwt(token)
  return payload ? { _id: payload._id, email: payload.email, username: payload.username, fullname: payload.fullname } : null
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [booting, setBooting] = useState(true)

  useEffect(() => {
    setAuthLostHandler(() => setUser(null))
    ;(async () => {
      const token = getAccessToken()
      const payload = token && decodeJwt(token)
      if (payload && payload.exp * 1000 > Date.now() + 5000) {
        setUser(userFromToken(token))
      } else {
        try { setUser(userFromToken(await refreshSession())) } catch { clearTokens() }
      }
      setBooting(false)
    })()
  }, [])

  const login = useCallback(async ({ identifier, password }) => {
    const id = identifier.trim()
    const data = await userApi.login({ ...(id.includes('@') ? { email: id } : { username: id }), password })
    saveTokens(data.accesstoken, data.refreshtoken)
    setUser(data.user || userFromToken(data.accesstoken))
  }, [])

  const signup = useCallback(async (form) => {
    await userApi.register(form)
    await login({ identifier: form.username, password: form.password })
  }, [login])

  const logout = useCallback(async () => {
    try { await userApi.logout() } catch { /* already logged out */ }
    clearTokens()
    setUser(null)
  }, [])

  const value = useMemo(() => ({ user, booting, login, signup, logout }), [user, booting, login, signup, logout])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
