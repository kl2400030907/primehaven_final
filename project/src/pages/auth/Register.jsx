import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, User, Phone, UserPlus } from 'lucide-react'
import AuthLayout from '../../layouts/AuthLayout'
import { Input, PasswordInput, Select } from '../../components/FormControls'
import Spinner from '../../components/Spinner'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { ROLES } from '../../utils/helpers'

export default function Register() {
  const { register } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    fullName: '',
    username: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: ROLES.CLIENT,
    terms: false,
  })
  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState({})

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const validate = () => {
    const e = {}
    if (!form.username.trim()) e.username = 'Choose a username.'
    if (form.password.length < 6) e.password = 'Password must be at least 6 characters.'
    if (form.confirmPassword !== form.password) e.confirmPassword = 'Passwords do not match.'
    if (form.role === ROLES.ADMIN) e.role = 'Admin accounts cannot be self-registered.'
    if (!form.terms) e.terms = 'You must accept the terms to continue.'
    return e
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length) return
    setSubmitting(true)
    try {
      await register({
        fullName: form.fullName.trim(),
        username: form.username.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        password: form.password,
        role: form.role,
      })
      toast.success('Account created. Please sign in.')
      navigate('/login')
    } catch (err) {
      const msg =
        err?.response?.data?.message || err?.message || 'Registration failed. Please try again.'
      toast.error(msg)
      setErrors({ form: msg })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Join PrimeHaven as a client or agent."
    >
      {errors.form && (
        <div className="mb-4 rounded-lg border border-error-200 bg-error-50 px-4 py-3 text-sm text-error-700">
          {errors.form}
        </div>
      )}
      <p className="mb-4 text-xs text-navy-400">
        The backend registration endpoint stores username, password, and role only. Name, email, and phone are not saved.
      </p>
      <form onSubmit={onSubmit} className="space-y-4">
        <Input label="Full name" icon={User} value={form.fullName} onChange={set('fullName')} error={errors.fullName} placeholder="Jane Doe" />
        <Input label="Username" icon={User} value={form.username} onChange={set('username')} error={errors.username} placeholder="janedoe" />
        <Input label="Email" type="email" icon={Mail} value={form.email} onChange={set('email')} error={errors.email} placeholder="you@example.com" />
        <Input label="Phone number" icon={Phone} value={form.phone} onChange={set('phone')} error={errors.phone} placeholder="+91 98765 43210" />
        <div className="grid gap-4 sm:grid-cols-2">
          <PasswordInput label="Password" value={form.password} onChange={set('password')} error={errors.password} placeholder="••••••••" />
          <PasswordInput label="Confirm password" value={form.confirmPassword} onChange={set('confirmPassword')} error={errors.confirmPassword} placeholder="••••••••" />
        </div>
        <Select label="Role" value={form.role} onChange={set('role')} error={errors.role}>
          <option value={ROLES.CLIENT}>Client — browse and book properties</option>
          <option value={ROLES.AGENT}>Agent — manage properties</option>
        </Select>
        <label className="flex items-start gap-2 text-sm text-navy-600">
          <input
            type="checkbox"
            checked={form.terms}
            onChange={(e) => setForm((f) => ({ ...f, terms: e.target.checked }))}
            className="mt-0.5 h-4 w-4 rounded border-navy-300 text-teal-500 focus:ring-teal-400"
          />
          <span>
            I agree to the <a className="font-medium text-teal-600">Terms of Service</a> and{' '}
            <a className="font-medium text-teal-600">Privacy Policy</a>.
          </span>
        </label>
        {errors.terms && <p className="-mt-2 text-xs font-medium text-error-600">{errors.terms}</p>}
        <button type="submit" className="btn-primary w-full" disabled={submitting}>
          {submitting ? <Spinner size="sm" /> : <UserPlus className="h-4 w-4" />}
          Create account
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-navy-500">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-teal-600 hover:text-teal-700">
          Sign in
        </Link>
      </p>
      <p className="mt-3 text-center text-xs text-navy-400">
        This form offers client and agent registration only.
      </p>
    </AuthLayout>
  )
}
