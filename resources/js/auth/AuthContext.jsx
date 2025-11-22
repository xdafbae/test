import React, { useState, useMemo, useEffect, createContext, useContext } from 'react'
import axios from 'axios'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('token') || null)

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
      axios.get('/api/me').then(res => setUser(res.data.user)).catch(() => logout())
    }
  }, [])

  const login = async (username, password) => {
    const { data } = await axios.post('/api/login', { username, password })
    setToken(data.token)
    localStorage.setItem('token', data.token)
    axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`
    setUser(data.user)
  }

  const register = async (username, password, password_confirmation, role) => {
    const { data } = await axios.post('/api/register', { username, password, password_confirmation, role })
    setToken(data.token)
    localStorage.setItem('token', data.token)
    axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`
    setUser(data.user)
  }

  const logout = async () => {
    try { await axios.post('/api/logout') } catch {}
    setUser(null)
    setToken(null)
    localStorage.removeItem('token')
    delete axios.defaults.headers.common['Authorization']
  }

  const value = useMemo(() => ({ user, token, login, register, logout }), [user, token])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() { return useContext(AuthContext) }