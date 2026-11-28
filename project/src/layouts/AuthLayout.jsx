import { Link } from 'react-router-dom'
import Logo from '../components/Logo'
import { ShieldCheck, TrendingUp, Users } from 'lucide-react'

const HERO_IMG =
  'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1200'

export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Brand / hero panel */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-navy-900 p-10 text-white lg:flex">
        <img
          src={HERO_IMG}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-25"
          onError={(e) => {
            e.currentTarget.style.display = 'none'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy-900/90 via-navy-900/70 to-navy-950/95" />
        <div className="relative">
          <Logo size="md" variant="light" />
        </div>
        <div className="relative">
          <h2 className="font-display text-4xl font-extrabold leading-tight">
            Find your <span className="text-teal-400">prime</span> address.
          </h2>
          <p className="mt-4 max-w-md text-navy-200">
            PrimeHaven connects clients, agents and administrators on one secure platform —
            from property discovery to booking and payments.
          </p>
          <div className="mt-8 space-y-4">
            {[
              { icon: TrendingUp, title: 'Premium listings', text: 'Curated, verified properties.' },
              { icon: Users, title: 'Role-based access', text: 'Tailored dashboards for every role.' },
              { icon: ShieldCheck, title: 'Secure payments', text: 'Razorpay-verified transactions.' },
            ].map((f) => (
              <div key={f.title} className="flex items-start gap-3">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/10 text-teal-400">
                  <f.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold">{f.title}</p>
                  <p className="text-sm text-navy-300">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <p className="relative text-xs text-navy-400">© {new Date().getFullYear()} PrimeHaven. All rights reserved.</p>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center bg-slate-50 px-5 py-10 sm:px-10">
        <div className="w-full max-w-md">
          <div className="mb-6 flex justify-center lg:hidden">
            <Logo size="md" />
          </div>
          <h1 className="font-display text-2xl font-bold text-navy-900">{title}</h1>
          {subtitle && <p className="mt-1 text-sm text-navy-500">{subtitle}</p>}
          <div className="mt-6">{children}</div>
        </div>
      </div>
    </div>
  )
}
