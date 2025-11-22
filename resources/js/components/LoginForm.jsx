import React, { useState } from 'react'
import { useAuth } from '../auth/AuthContext.jsx'

export default function LoginForm(){
  const { login } = useAuth()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const submit = async e => {
    e.preventDefault()
    setError('')
    try { await login(username, password) } catch { setError('Login gagal') }
  }
  return (
    <div className="card">
      <div className="title">Masuk</div>
      <form onSubmit={submit} className="form">
        <input className="input" placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} />
        <input className="input" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        {error && <div className="muted" style={{color:'#ef4444'}}>{error}</div>}
        <button className="button" type="submit">Masuk</button>
      </form>
    </div>
  )
}