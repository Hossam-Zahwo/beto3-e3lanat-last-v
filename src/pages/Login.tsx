import React, { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const { login } = useAuth()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const nav = useNavigate()

  const handle = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    try {
      await login(username, password)
      nav('/tickets')
    } catch (err: any) {
      setError(err.message || 'Login failed')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <form onSubmit={handle} className="w-full max-w-md rounded-3xl border border-slate-100 bg-white p-8 shadow-xl">
        <h2 className="text-2xl font-bold mb-2 text-slate-900">Welcome back</h2>
        <p className="text-sm text-slate-500 mb-6">Sign in with your admin-provisioned credentials.</p>
        {error && <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>}
        <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
        <input
          className="w-full mb-4 rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-200"
          value={username}
          onChange={e => setUsername(e.target.value)}
          type="email"
          required
        />
        <label className="block text-sm font-medium text-slate-700 mb-2">Password</label>
        <input
          type="password"
          className="w-full mb-6 rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-200"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <button className="w-full rounded-full bg-amber-500 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-amber-600 transition-colors">
          Login
        </button>
        <p className="mt-4 text-center text-xs text-slate-400">
          Need an account? Please contact your administrator.
        </p>
      </form>
    </div>
  )
}

export default Login
