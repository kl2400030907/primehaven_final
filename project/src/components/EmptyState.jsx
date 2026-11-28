import { Inbox } from 'lucide-react'
import { classNames } from '../utils/helpers'

export default function EmptyState({
  icon: Icon = Inbox,
  title = 'Nothing here yet',
  description,
  action,
  className,
}) {
  return (
    <div
      className={classNames(
        'flex flex-col items-center justify-center rounded-xl border border-dashed border-navy-200 bg-white px-6 py-14 text-center',
        className,
      )}
    >
      <div className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-navy-50 text-navy-400">
        <Icon className="h-7 w-7" />
      </div>
      <h3 className="text-base font-semibold text-navy-900">{title}</h3>
      {description && <p className="mt-1 max-w-sm text-sm text-navy-500">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
