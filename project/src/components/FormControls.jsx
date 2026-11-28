import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { classNames } from '../utils/helpers'

export function Input({ label, type = 'text', error, icon: Icon, className, ...props }) {
  return (
    <div className={className}>
      {label && <label className="label-field">{label}</label>}
      <div className="relative">
        {Icon && <Icon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400" />}
        <input
          type={type}
          className={classNames('input-field', Icon && 'pl-9', error && 'border-error-400 focus:ring-error-200')}
          {...props}
        />
      </div>
      {error && <p className="mt-1 text-xs font-medium text-error-600">{error}</p>}
    </div>
  )
}

export function PasswordInput({ label, error, className, ...props }) {
  const [show, setShow] = useState(false)
  return (
    <div className={className}>
      {label && <label className="label-field">{label}</label>}
      <div className="relative">
        <input
          type={show ? 'text' : 'password'}
          className={classNames('input-field pr-10', error && 'border-error-400 focus:ring-error-200')}
          {...props}
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-navy-400 hover:text-navy-700"
          tabIndex={-1}
          aria-label={show ? 'Hide password' : 'Show password'}
        >
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
      {error && <p className="mt-1 text-xs font-medium text-error-600">{error}</p>}
    </div>
  )
}

export function Select({ label, error, children, className, ...props }) {
  return (
    <div className={className}>
      {label && <label className="label-field">{label}</label>}
      <select className={classNames('input-field', error && 'border-error-400')} {...props}>
        {children}
      </select>
      {error && <p className="mt-1 text-xs font-medium text-error-600">{error}</p>}
    </div>
  )
}

export function TextArea({ label, error, className, ...props }) {
  return (
    <div className={className}>
      {label && <label className="label-field">{label}</label>}
      <textarea className={classNames('input-field min-h-[96px]', error && 'border-error-400')} {...props} />
      {error && <p className="mt-1 text-xs font-medium text-error-600">{error}</p>}
    </div>
  )
}
