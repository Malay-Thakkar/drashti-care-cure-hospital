import { useMemo, useState } from 'react'
import MainLayout from '../layouts/MainLayout'

function AdminPanel() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [message, setMessage] = useState('')

  const canAccess = useMemo(() => {
    return username === import.meta.env.VITE_ADMIN_USERNAME && password === import.meta.env.VITE_ADMIN_PASSWORD
  }, [username, password])

  const handleLogin = (event) => {
    event.preventDefault()
    if (canAccess) {
      setIsLoggedIn(true)
      setMessage('')
    } else {
      setMessage('Invalid credentials')
    }
  }

  return (
    <MainLayout>
      <section className="section-padding bg-slate-50">
        <div className="section-container max-w-3xl rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft">
          <h1 className="text-3xl font-semibold text-slate-900">Admin Panel</h1>
          <p className="mt-4 text-slate-600">This login is client-side only and is not a secure authentication mechanism.</p>
          {!isLoggedIn ? (
            <form onSubmit={handleLogin} className="mt-8 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Username</label>
                <input className="w-full rounded-xl border border-slate-200 px-4 py-3" value={username} onChange={(event) => setUsername(event.target.value)} />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Password</label>
                <input type="password" className="w-full rounded-xl border border-slate-200 px-4 py-3" value={password} onChange={(event) => setPassword(event.target.value)} />
              </div>
              {message && <p className="text-sm text-red-600">{message}</p>}
              <button type="submit" className="btn-primary">Login</button>
            </form>
          ) : (
            <div className="mt-8 rounded-[1.5rem] bg-primary-50 p-6">
              <h2 className="text-2xl font-semibold text-slate-900">Blog Editor</h2>
              <p className="mt-3 text-slate-600">This area is ready for a richer editor experience and JSON export functionality.</p>
            </div>
          )}
        </div>
      </section>
    </MainLayout>
  )
}

export default AdminPanel
