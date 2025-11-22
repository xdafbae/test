import React from 'react'
import { createRoot } from 'react-dom/client'
import '../css/app.css'
import { AuthProvider, useAuth } from './auth/AuthContext.jsx'
import LoginForm from './components/LoginForm.jsx'
import RegisterForm from './components/RegisterForm.jsx'
import PetugasAPembelian from './pages/PetugasA.jsx'
import PetugasBValidasi from './pages/PetugasB.jsx'

function RoleGuard({ role, children }) {
  const { user } = useAuth()
  if (!user || user.role !== role) return null
  return children
}

function Dashboard() {
  const { user, logout } = useAuth()
  return (
    <div>
      <div className="header">
        <div className="brand"><span className="brand-badge">A</span> Accessories App</div>
        <div className="row">
          <div className="muted">Masuk sebagai {user.username} ({user.role})</div>
          <button className="button secondary" onClick={logout}>Logout</button>
        </div>
      </div>
      <div className="grid">
        <div className="col-6">
          <RoleGuard role="petugas_a"><PetugasAPembelian /></RoleGuard>
        </div>
        <div className="col-6">
          <RoleGuard role="petugas_b"><PetugasBValidasi /></RoleGuard>
        </div>
      </div>
    </div>
  )
}

function App() {
  const { user } = useAuth()
  return (
    <div className="container">
      {user ? (<Dashboard />) : (
        <div className="grid">
          <div className="col-6"><LoginForm /></div>
          <div className="col-6"><RegisterForm /></div>
        </div>
      )}
    </div>
  )
}

function mount(){
  const rootEl = document.getElementById('root')
  if (rootEl) {
    createRoot(rootEl).render(<AuthProvider><App /></AuthProvider>)
  }
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mount)
} else {
  mount()
}