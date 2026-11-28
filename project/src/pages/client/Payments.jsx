import { useEffect, useMemo, useState } from 'react'
import { CreditCard, Download, Eye, Search } from 'lucide-react'
import PageHeader from '../../components/PageHeader'
import DataTable from '../../components/DataTable'
import Modal from '../../components/Modal'
import { Select } from '../../components/FormControls'
import { StatusBadge } from '../../components/Badge'
import { useAuth } from '../../context/AuthContext'
import { getClientPreviewHistory } from '../../services/demoData'
import { formatCurrency, formatDateTime, downloadJSON } from '../../utils/helpers'

export default function Payments() {
  const { user } = useAuth()
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [receipt, setReceipt] = useState(null)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  useEffect(() => {
    setLoading(true)
    setRows([])
    setReceipt(null)
    setError('')
    try {
      const previews = getClientPreviewHistory(user?.id)
      setRows(previews.payments.filter((payment) => String(payment.userId) === String(user?.id)))
    } catch (err) {
      setRows([])
      setError(err?.message || 'Could not load preview payment history.')
    } finally {
      setLoading(false)
    }
  }, [user?.id])

  const pendingTotal = useMemo(
    () => rows
      .filter((payment) => payment.status === 'PENDING')
      .reduce((sum, payment) => sum + Number(payment.amount || 0), 0),
    [rows],
  )
  const recordedTotal = useMemo(
    () => rows.reduce((sum, payment) => sum + Number(payment.amount || 0), 0),
    [rows],
  )
  const visibleRows = rows.filter((payment) => {
    const searchable = [
      payment.paymentId,
      payment.propertyId,
      payment.propertyTitle,
      payment.amount,
      payment.method,
      payment.status,
    ].join(' ').toLowerCase()
    return searchable.includes(search.trim().toLowerCase()) &&
      (!statusFilter || payment.status === statusFilter)
  })

  const downloadReceipt = (payment) => {
    const previewReceipt = {
      recordType: 'Local preview only; not proof of payment.',
      ...payment,
      note: 'No funds were charged, and this record was not verified by a payment provider.',
    }
    downloadJSON(previewReceipt, `preview-receipt-${payment.paymentId}.json`)
  }

  const columns = [
    { key: 'paymentId', label: 'Transaction ID', render: (payment) => <span className="font-mono text-xs">{payment.paymentId}</span> },
    {
      key: 'property',
      label: 'Property',
      render: (payment) => (
        <div>
          <p className="font-medium text-navy-900">{payment.propertyTitle}</p>
          <p className="text-xs text-navy-500">Property #{payment.propertyId}</p>
        </div>
      ),
    },
    { key: 'amount', label: 'Amount', render: (payment) => formatCurrency(payment.amount) },
    { key: 'method', label: 'Method', render: (payment) => payment.method },
    { key: 'status', label: 'Status', render: (payment) => <StatusBadge status={payment.status} /> },
    { key: 'createdAt', label: 'Date', render: (payment) => formatDateTime(payment.createdAt) },
    {
      key: 'actions',
      label: '',
      render: (payment) => (
        <div className="flex justify-end gap-2">
          <button
            className="btn-ghost px-2"
            onClick={() => setReceipt(payment)}
            title="View preview receipt"
            aria-label={`View preview receipt for ${payment.paymentId}`}
          >
            <Eye className="h-4 w-4" />
          </button>
          <button
            className="btn-ghost px-2"
            onClick={() => downloadReceipt(payment)}
            title="Download preview receipt"
            aria-label={`Download preview receipt for ${payment.paymentId}`}
          >
            <Download className="h-4 w-4" />
          </button>
        </div>
      ),
    },
  ]

  return (
    <div>
      <PageHeader
        title="Payments"
        subtitle="Transaction-history previews. No payments are processed or verified here."
        actions={<span className="badge bg-navy-100 text-navy-700">Local preview</span>}
      />

      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        {[
          { label: 'Preview records', value: rows.length, detail: 'Account-scoped examples' },
          { label: 'Total preview amount', value: formatCurrency(recordedTotal), detail: 'Sum of all statuses; not funds received' },
          { label: 'Pending preview amount', value: formatCurrency(pendingTotal), detail: 'Failed and cancelled amounts excluded' },
        ].map((summary) => (
          <div className="card p-4" key={summary.label}>
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-teal-50 text-teal-600">
                <CreditCard className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm text-navy-500">{summary.label}</p>
                <p className="font-display text-xl font-bold text-navy-900">{summary.value}</p>
                <p className="mt-1 text-xs text-navy-400">{summary.detail}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="mb-4 text-xs text-navy-500">
        These examples are stored only in this browser for this account. They are separate from backend transactions and are not payment receipts.
      </p>

      <div className="mb-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_12rem]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400" />
          <input
            className="input-field pl-9"
            aria-label="Search transaction previews"
            placeholder="Search transaction or property…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <Select aria-label="Filter preview transactions by status" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
          <option value="">All statuses</option>
          <option value="PENDING">PENDING</option>
          <option value="FAILED">FAILED</option>
          <option value="CANCELLED">CANCELLED</option>
        </Select>
      </div>

      {error ? (
        <div className="rounded-lg border border-error-200 bg-error-50 px-4 py-3 text-sm text-error-700" role="alert">
          {error}
        </div>
      ) : (
        <DataTable
          columns={columns}
          rows={visibleRows}
          loading={loading}
          rowKey={(payment) => payment.paymentId}
          emptyTitle="No matching transaction previews"
          emptyDescription="Try a different search or status filter."
        />
      )}

      <Modal
        open={!!receipt}
        onClose={() => setReceipt(null)}
        title="Preview receipt"
        footer={
          <>
            <button className="btn-secondary" onClick={() => setReceipt(null)}>Close</button>
            <button className="btn-primary" onClick={() => receipt && downloadReceipt(receipt)}>
              <Download className="h-4 w-4" /> Download
            </button>
          </>
        }
      >
        {receipt && (
          <div className="space-y-2 text-sm">
            {[
              ['Transaction ID', receipt.paymentId, true],
              ['Property', `${receipt.propertyTitle} (#${receipt.propertyId})`, false],
              ['Amount', formatCurrency(receipt.amount), false],
              ['Method', receipt.method, false],
              ['Status', receipt.status, false],
              ['Date', formatDateTime(receipt.createdAt), false],
            ].map(([label, value, mono]) => (
              <div className="flex items-center justify-between border-b border-navy-50 py-2" key={label}>
                <span className="text-navy-500">{label}</span>
                <span className={`font-medium text-navy-900 ${mono ? 'font-mono text-xs' : ''}`}>
                  {label === 'Status' ? <StatusBadge status={value} /> : value}
                </span>
              </div>
            ))}
            <p className="mt-3 rounded bg-navy-50 px-3 py-2 text-xs text-navy-600">
              Preview only — not proof of payment. No funds were charged or verified by a payment provider.
            </p>
          </div>
        )}
      </Modal>
    </div>
  )
}
