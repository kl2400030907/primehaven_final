import { classNames } from '../utils/helpers'

export default function StatCard({ icon: Icon, label, value, hint, tone = 'teal', loading }) {
  const tones = {
    teal: 'bg-teal-50 text-teal-600',
    navy: 'bg-navy-50 text-navy-700',
    success: 'bg-success-50 text-success-600',
    warning: 'bg-warning-50 text-warning-600',
    error: 'bg-error-50 text-error-600',
  }
  return (
    <div className="card p-5 transition hover:shadow-cardhover">
      <div className="flex items-start justify-between">
        <div className={classNames('grid h-11 w-11 place-items-center rounded-lg', tones[tone])}>
          <Icon className="h-5 w-5" />
        </div>
        {hint && <span className="text-xs font-medium text-navy-400">{hint}</span>}
      </div>
      <p className="mt-3 text-sm font-medium text-navy-500">{label}</p>
      <p className="mt-1 font-display text-2xl font-bold text-navy-900">
        {loading ? <span className="skeleton inline-block h-7 w-16 rounded" /> : value}
      </p>
    </div>
  )
}
