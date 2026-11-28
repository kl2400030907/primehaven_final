import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import Logo from '../components/Logo'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-5 text-center">
      <Logo size="md" className="mb-8" />
      <div className="grid h-16 w-16 place-items-center rounded-full bg-navy-50 text-navy-400">
        <Compass className="h-8 w-8" />
      </div>
      <h1 className="mt-5 font-display text-3xl font-bold text-navy-900">Page not found</h1>
      <p className="mt-2 max-w-sm text-sm text-navy-500">
        The page you're looking for doesn't exist or may have moved.
      </p>
      <Link to="/" className="btn-primary mt-6">Back to PrimeHaven</Link>
    </div>
  )
}
