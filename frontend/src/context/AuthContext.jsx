import { createContext, useState, useEffect, useCallback } from 'react'
import * as api from '../services/api'

export const AuthContext = createContext(null)

const TOKEN_KEY = 'token'
const USER_KEY = 'user'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [loading, setLoading] = useState(true)

  const isAuthenticated = !!token && !!user

  const initFromStorage = useCallback(() => {
    const storedToken = localStorage.getItem(TOKEN_KEY)
    const storedUser = localStorage.getItem(USER_KEY)
    if (storedToken && storedUser) {
      try {
        setToken(storedToken)
        setUser(JSON.parse(storedUser))
      } catch {
        localStorage.removeItem(TOKEN_KEY)
        localStorage.removeItem(USER_KEY)
      }
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    initFromStorage()
  }, [initFromStorage])

  const login = async (usernameOrEmail, password) => {
    const isEmail = usernameOrEmail?.includes('@')
    const res = await api.login(
      isEmail ? undefined : usernameOrEmail,
      isEmail ? usernameOrEmail : undefined,
      password
    )
    const { token: newToken, userId, username, email } = res.data
    const userData = { id: userId, username, email }
    localStorage.setItem(TOKEN_KEY, newToken)
    localStorage.setItem(USER_KEY, JSON.stringify(userData))
    setToken(newToken)
    setUser(userData)
    return res.data
  }

  const signup = async (username, email, password) => {
    const res = await api.signup(username, email, password)
    const { token: newToken, userId, username: u, email: e } = res.data
    const userData = { id: userId, username: u, email: e }
    localStorage.setItem(TOKEN_KEY, newToken)
    localStorage.setItem(USER_KEY, JSON.stringify(userData))
    setToken(newToken)
    setUser(userData)
    return res.data
  }

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
    setToken(null)
    setUser(null)
  }, [])

  const value = {
    user,
    token,
    isAuthenticated,
    loading,
    login,
    signup,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
