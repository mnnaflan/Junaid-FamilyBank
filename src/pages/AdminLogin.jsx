import { useState } from 'react'
import { Link } from 'react-router-dom'
import { KeyRound } from 'lucide-react'
import { supabase } from '../supabaseClient.js'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setSubmitting(false)
    if (error) setError(error.message)
  }

  return (
    <div className="min-h-screen bg-coverdark flex items-center justify-center px-4">
      <div className="w-full max-w-sm bg-paper rounded-md shadow-2xl p-8">
        <div className="flex items-center gap-2 text-cover mb-6">
          <KeyRound size={20} />
          <h1 className="font-display text-xl font-semibold text-ink">Admin sign in</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-body text-xs uppercase tracking-wide text-charcoal/50 mb-1">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-charcoal/20 rounded-sm px-3 py-2 font-body text-sm bg-white focus:border-cover outline-none"
            />
          </div>
          <div>
            <label className="block font-body text-xs uppercase tracking-wide text-charcoal/50 mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-charcoal/20 rounded-sm px-3 py-2 font-body text-sm bg-white focus:border-cover outline-none"
            />
          </div>

          {error && <p className="font-body text-sm text-stamp">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-cover text-paper font-body text-sm font-medium py-2.5 rounded-sm hover:bg-coverdark transition-colors disabled:opacity-50"
          >
            {submitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <Link to="/" className="block text-center font-body text-xs text-charcoal/40 mt-6 hover:text-cover">
          ← Back to family view
        </Link>
      </div>
    </div>
  )
}
