import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Mail, Lock, LogIn } from 'lucide-react'
import AuthLayout from '../../layouts/AuthLayout'
import { Input, PasswordInput } from '../../components/FormControls'
import Spinner from '../../components/Spinner'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { ROLES } from '../../utils/helpers'
import { DEMO_DATA_MODE } from '../../services/demoData'

export default function Login() {
  const { login } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const [params] = useSearchParams()

  const [form, setForm] = useState({ username: '', password: '', remember: true })
  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState({})

  const sessionExpired = params.get('session') === 'expired'

  const roleHome = (role) => {
    const r = String(role || '').toUpperCase()
    if (r === ROLES.ADMIN) return '/admin'
    if (r === ROLES.AGENT) return '/agent'
    return '/client'
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const errs = {}
    if (!form.username.trim()) errs.username = 'Enter your username or email.'
    if (!form.password) errs.password = 'Enter your password.'
    setErrors(errs)
    if (Object.keys(errs).length) return

    setSubmitting(true)
    try {
      const { role } = await login({
        username: form.username.trim(),
        password: form.password,
      })
      toast.success('Welcome back to PrimeHaven.')
      navigate(roleHome(role), { replace: true })
    } catch (err) {
      const msg =
        err?.response?.data?.message || err?.message || 'Login failed. Please check your credentials.'
      toast.error(msg)
      setErrors({ form: msg })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout title="Sign in to your account" subtitle="Access your PrimeHaven dashboard.">
      {sessionExpired && (
        <div className="mb-4 rounded-lg border border-warning-200 bg-warning-50 px-4 py-3 text-sm text-warning-700">
          Your session has expired. Please sign in again.
        </div>
      )}
      {DEMO_DATA_MODE && (
        <div className="mb-4 rounded-lg border border-teal-200 bg-teal-50 px-4 py-3 text-xs text-teal-800">
          <p className="font-semibold">Demo data mode is on — no backend needed.</p>
          <p className="mt-1">
            Sign in with <span className="font-mono">client</span> / <span className="font-mono">password</span>,{' '}
            <span className="font-mono">agent</span> / <span className="font-mono">password</span>, or{' '}
            <span className="font-mono">admin</span> / <span className="font-mono">password</span>.
          </p>
        </div>
      )}
      {errors.form && (
        <div className="mb-4 rounded-lg border border-error-200 bg-error-50 px-4 py-3 text-sm text-error-700">
          {errors.form}
        </div>
      )}
      <form onSubmit={onSubmit} className="space-y-4">
        <Input
          label="Username"
          icon={Mail}
          placeholder="your-username"
          value={form.username}
          onChange={(e) => setForm((f) => ({ ...f, username: e.target.value }))}
          error={errors.username}
          autoComplete="username"
        />
        <PasswordInput
          label="Password"
          icon={Lock}
          placeholder="••••••••"
          value={form.password}
          onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
          error={errors.password}
          autoComplete="current-password"
        />
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-navy-600">
            <input
              type="checkbox"
              checked={form.remember}
              onChange={(e) => setForm((f) => ({ ...f, remember: e.target.checked }))}
              className="h-4 w-4 rounded border-navy-300 text-teal-500 focus:ring-teal-400"
            />
            Remember me
          </label>
          <Link to="/forgot-password" className="font-medium text-teal-600 hover:text-teal-700">
            Forgot password?
          </Link>
        </div>
        <button type="submit" className="btn-primary w-full" disabled={submitting}>
          {submitting ? <Spinner size="sm" /> : <LogIn className="h-4 w-4" />}
          Sign in
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-navy-500">
        Don't have an account?{' '}
        <Link to="/register" className="font-semibold text-teal-600 hover:text-teal-700">
          Create one
        </Link>
      </p>
    </AuthLayout>
  )
}
