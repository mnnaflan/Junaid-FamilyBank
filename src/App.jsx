import { HashRouter, Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard.jsx'
import AdminLogin from './pages/AdminLogin.jsx'
import AdminPanel from './pages/AdminPanel.jsx'
import { AuthProvider, useAuth } from './AuthContext.jsx'

export default function App() {
  return (
    <AuthProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/admin" element={<AdminGate />} />
        </Routes>
      </HashRouter>
    </AuthProvider>
  )
}

function AdminGate() {
  const { session, loading } = useAuth()
  if (loading) {
    return (
      <div className="min-h-screen bg-coverdark flex items-center justify-center text-paper font-body">
        Loading…
      </div>
    )
  }
  return session ? <AdminPanel /> : <AdminLogin />
}
