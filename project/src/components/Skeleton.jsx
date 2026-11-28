import { classNames } from '../utils/helpers'

export function SkeletonCard({ className }) {
  return (
    <div className={classNames('card p-4', className)}>
      <div className="skeleton mb-3 h-40 w-full rounded-lg" />
      <div className="skeleton mb-2 h-4 w-3/4 rounded" />
      <div className="skeleton mb-2 h-3 w-1/2 rounded" />
      <div className="skeleton h-8 w-full rounded" />
    </div>
  )
}

export function SkeletonRow({ cols = 5 }) {
  return (
    <tr>
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} className="px-4 py-3">
          <div className="skeleton h-4 w-full rounded" />
        </td>
      ))}
    </tr>
  )
}

export function SkeletonStatCard() {
  return (
    <div className="card p-5">
      <div className="skeleton mb-3 h-10 w-10 rounded-lg" />
      <div className="skeleton mb-2 h-3 w-20 rounded" />
      <div className="skeleton h-6 w-16 rounded" />
    </div>
  )
}

export default function Skeleton({ count = 3, type = 'card' }) {
  if (type === 'row') return Array.from({ length: count }).map((_, i) => <SkeletonRow key={i} />)
  if (type === 'stat')
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: count }).map((_, i) => (
          <SkeletonStatCard key={i} />
        ))}
      </div>
    )
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  )
}
