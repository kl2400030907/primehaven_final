import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react'
import AuthLayout from '../../layouts/AuthLayout'
import { Input } from '../../components/FormControls'

export default function ForgotPassword() {
  return (
    <AuthLayout title="Reset your password" subtitle="We'll send reset instructions to your email.">
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <Input label="Email" type="email" icon={Mail} placeholder="you@example.com" />
        <button className="btn-primary w-full">Send reset link</button>
      </form>
      <p className="mt-6 text-center text-sm text-navy-500">
        <Link to="/login" className="font-semibold text-teal-600 hover:text-teal-700">
          Back to sign in
        </Link>
      </p>
    </AuthLayout>
  )
}
