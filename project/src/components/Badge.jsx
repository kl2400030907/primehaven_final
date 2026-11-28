import { classNames } from '../utils/helpers'
import {
  PROPERTY_STATUS,
  INQUIRY_STATUS,
  VISIT_STATUS,
  PAYMENT_STATUS,
} from '../utils/helpers'

const STATUS_STYLES = {
  AVAILABLE: 'bg-success-100 text-success-700',
  SOLD: 'bg-error-100 text-error-700',
  RESERVED: 'bg-warning-100 text-warning-700',
  UNAVAILABLE: 'bg-navy-100 text-navy-600',
  PENDING: 'bg-warning-100 text-warning-700',
  APPROVED: 'bg-success-100 text-success-700',
  REJECTED: 'bg-error-100 text-error-700',
  RESPONDED: 'bg-teal-100 text-teal-700',
  CLOSED: 'bg-navy-100 text-navy-600',
  SCHEDULED: 'bg-teal-100 text-teal-700',
  COMPLETED: 'bg-success-100 text-success-700',
  CANCELLED: 'bg-error-100 text-error-700',
  SUCCESS: 'bg-success-100 text-success-700',
  FAILED: 'bg-error-100 text-error-700',
  REFUNDED: 'bg-warning-100 text-warning-700',
}

export function StatusBadge({ status, className }) {
  const value = String(status || '').toUpperCase()
  const style = STATUS_STYLES[value] || 'bg-navy-100 text-navy-600'
  return <span className={classNames('badge', style, className)}>{value || 'UNKNOWN'}</span>
}

export function RoleBadge({ role, className }) {
  const styles = {
    ADMIN: 'bg-error-100 text-error-700',
    AGENT: 'bg-teal-100 text-teal-700',
    CLIENT: 'bg-navy-100 text-navy-700',
  }
  const value = String(role || '').toUpperCase()
  return <span className={classNames('badge', styles[value] || 'bg-navy-100 text-navy-700', className)}>{value}</span>
}

export { PROPERTY_STATUS, INQUIRY_STATUS, VISIT_STATUS, PAYMENT_STATUS }
