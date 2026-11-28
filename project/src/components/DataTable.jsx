import { Inbox } from 'lucide-react'
import EmptyState from './EmptyState'
import Spinner from './Spinner'
import Pagination from './Pagination'
import { classNames } from '../utils/helpers'

export default function DataTable({
  columns,
  rows,
  loading,
  emptyTitle = 'No records found',
  emptyDescription,
  page = 1,
  pageCount = 1,
  total = 0,
  onPageChange,
  rowKey = (r, i) => r.id || i,
}) {
  if (loading && (!rows || rows.length === 0)) {
    return (
      <div className="card overflow-hidden">
        <div className="flex items-center justify-center px-4 py-16 text-navy-400">
          <Spinner size="lg" />
        </div>
      </div>
    )
  }
  if (!rows || rows.length === 0) {
    return <EmptyState icon={Inbox} title={emptyTitle} description={emptyDescription} />
  }
  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-navy-100 bg-navy-50/50 text-xs uppercase tracking-wide text-navy-500">
            <tr>
              {columns.map((c) => (
                <th key={c.key} className={classNames('px-4 py-3 font-semibold', c.className)}>
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-50">
            {rows.map((row, i) => (
              <tr key={rowKey(row, i)} className="transition hover:bg-navy-50/40">
                {columns.map((c) => (
                  <td key={c.key} className={classNames('px-4 py-3 text-navy-700', c.className)}>
                    {c.render ? c.render(row, i) : row[c.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {onPageChange && (
        <div className="border-t border-navy-100">
          <Pagination page={page} pageCount={pageCount} total={total} onPageChange={onPageChange} />
        </div>
      )}
    </div>
  )
}
