import { ChevronLeft, ChevronRight } from 'lucide-react'
import { classNames } from '../utils/helpers'

export default function Pagination({ page, pageCount, total, onPageChange }) {
  if (pageCount <= 1) return null
  const from = (page - 1) * 10 + 1
  const to = Math.min(page * 10, total || 0)
  return (
    <div className="flex items-center justify-between gap-3 px-1 py-3">
      <p className="text-sm text-navy-500">
        {total > 0 ? `Showing ${from}–${to} of ${total}` : 'No results'}
      </p>
      <div className="flex items-center gap-1">
        <button
          className="btn-ghost px-2 py-1.5 disabled:opacity-40"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          aria-label="Previous page"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        {Array.from({ length: pageCount }).map((_, i) => {
          const p = i + 1
          if (p !== 1 && p !== pageCount && Math.abs(p - page) > 1) {
            if (p === page - 2 || p === page + 2)
              return (
                <span key={p} className="px-2 text-navy-300">
                  …
                </span>
              )
            return null
          }
          return (
            <button
              key={p}
              onClick={() => onPageChange(p)}
              className={classNames(
                'h-8 w-8 rounded-md text-sm font-medium transition',
                p === page ? 'bg-teal-500 text-white' : 'text-navy-600 hover:bg-navy-100',
              )}
            >
              {p}
            </button>
          )
        })}
        <button
          className="btn-ghost px-2 py-1.5 disabled:opacity-40"
          disabled={page >= pageCount}
          onClick={() => onPageChange(page + 1)}
          aria-label="Next page"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
