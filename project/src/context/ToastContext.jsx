import { createContext, useCallback, useContext, useState } from 'react'
import { CheckCircle2, AlertTriangle, Info, XCircle, X } from 'lucide-react'
import { classNames } from '../utils/helpers'

const ToastContext = createContext(null)

let idSeq = 0

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const remove = useCallback((id) => {
    setToasts((t) => t.filter((x) => x.id !== id))
  }, [])

  const push = useCallback(
    (type, message, opts = {}) => {
      const id = ++idSeq
      setToasts((t) => [...t, { id, type, message, title: opts.title }])
      setTimeout(() => remove(id), opts.duration || 4000)
    },
    [remove],
  )

  const toast = {
    success: (msg, opts) => push('success', msg, opts),
    error: (msg, opts) => push('error', msg, opts),
    info: (msg, opts) => push('info', msg, opts),
    warning: (msg, opts) => push('warning', msg, opts),
  }

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div className="pointer-events-none fixed top-4 right-4 z-[100] flex w-full max-w-sm flex-col gap-2">
        {toasts.map((t) => (
          <Toast key={t.id} toast={t} onClose={() => remove(t.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  )
}

function Toast({ toast, onClose }) {
  const config = {
    success: { icon: CheckCircle2, ring: 'border-success-500/30 bg-success-50 text-success-700' },
    error: { icon: XCircle, ring: 'border-error-500/30 bg-error-50 text-error-700' },
    warning: { icon: AlertTriangle, ring: 'border-warning-500/30 bg-warning-50 text-warning-700' },
    info: { icon: Info, ring: 'border-teal-500/30 bg-teal-50 text-teal-700' },
  }[toast.type] || { icon: Info, ring: 'border-navy-200 bg-white text-navy-700' }
  const Icon = config.icon
  return (
    <div
      className={classNames(
        'pointer-events-auto flex items-start gap-3 rounded-lg border px-4 py-3 shadow-cardhover animate-fadeIn',
        config.ring,
      )}
      role="alert"
    >
      <Icon className="mt-0.5 h-5 w-5 shrink-0" />
      <div className="flex-1 text-sm">
        {toast.title && <p className="font-semibold">{toast.title}</p>}
        <p className={classNames(!toast.title && 'font-medium', 'text-sm')}>{toast.message}</p>
      </div>
      <button onClick={onClose} className="shrink-0 opacity-60 hover:opacity-100">
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}
