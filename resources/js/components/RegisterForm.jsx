import React, { useState } from 'react'
import { useAuth } from '../auth/AuthContext.jsx'

export default function RegisterForm(){
  const { register } = useAuth()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [role, setRole] = useState('petugas_a')
  const [error, setError] = useState('')
  const submit = async e => {
    e.preventDefault()
    setError('')
    try { await register(username, password, confirm, role) } catch { setError('Register gagal') }
  }
  return (
    <div className="card">
      <div className="title">Daftar</div>
      <form onSubmit={submit} className="form">
        <input className="input" placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} />
        <input className="input" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <input className="input" placeholder="Konfirmasi Password" type="password" value={confirm} onChange={e=>setConfirm(e.target.value)} />
        <select className="select" value={role} onChange={e=>setRole(e.target.value)}>
          <option value="petugas_a">petugas_a</option>
          <option value="petugas_b">petugas_b</option>
        </select>
        {error && <div className="muted" style={{color:'#ef4444'}}>{error}</div>}
        <button className="button" type="submit">Daftar</button>
      </form>
    </div>
  )
}