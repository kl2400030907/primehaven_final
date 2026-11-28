import { useEffect } from 'react'
import { X, AlertTriangle } from 'lucide-react'
import { classNames } from '../utils/helpers'

export default function ConfirmDialog({
  open,
  title = 'Are you sure?',
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'danger',
  onConfirm,
  onCancel,
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onCancel?.()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onCancel])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-navy-950/50 backdrop-blur-sm animate-fadeIn" onClick={onCancel} />
      <div className="relative w-full max-w-md card p-6 animate-fadeIn">
        <div className="flex items-start gap-4">
          <div
            className={classNames(
              'grid h-11 w-11 shrink-0 place-items-center rounded-full',
              variant === 'danger' ? 'bg-error-50 text-error-600' : 'bg-warning-50 text-warning-600',
            )}
          >
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-navy-900">{title}</h3>
            {message && <p className="mt-1 text-sm text-navy-600">{message}</p>}
          </div>
          <button onClick={onCancel} className="text-navy-400 hover:text-navy-700">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <button className="btn-secondary" onClick={onCancel}>
            {cancelText}
          </button>
          <button className={variant === 'danger' ? 'btn-danger' : 'btn-primary'} onClick={onConfirm}>
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  )
}
