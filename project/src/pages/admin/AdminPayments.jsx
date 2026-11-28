import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'
import PageHeader from '../../components/PageHeader'
import DataTable from '../../components/DataTable'
import { paymentService } from '../../services/paymentService'
import { useToast } from '../../context/ToastContext'
import { normalizeList } from '../../hooks/useFetch'
import { formatCurrency, formatDateTime, downloadJSON } from '../../utils/helpers'
import { StatusBadge } from '../../components/Badge'

export default function AdminPayments() {
  const toast = useToast()
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    paymentService
      .list()
      .then((data) => setRows(normalizeList(data)))
      .catch((err) => toast.error(err?.message || 'Could not load payments.'))
      .finally(() => setLoading(false))
  }, [toast])

  const columns = [
    { key: 'paymentId', label: 'Transaction', render: (r) => <span className="font-mono text-xs">{r.paymentId}</span> },
    { key: 'propertyTitle', label: 'Property', render: (r) => r.propertyTitle || `#${r.propertyId}` },
    { key: 'amount', label: 'Amount', render: (r) => formatCurrency(r.amount) },
    { key: 'method', label: 'Method', render: (r) => r.method || 'Razorpay' },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'createdAt', label: 'Date', render: (r) => formatDateTime(r.createdAt) },
    {
      key: 'actions',
      label: '',
      render: (r) => (
        <button className="btn-ghost px-2" onClick={() => downloadJSON(r, `payment-${r.paymentId}.json`)} title="Export">
          <Download className="h-4 w-4" />
        </button>
      ),
    },
  ]

  const total = rows.reduce((s, r) => s + Number(r.amount || 0), 0)

  return (
    <div>
      <PageHeader
        title="Payment Monitoring"
        subtitle="All transaction activity across the platform."
        actions={
          <span className="badge bg-warning-100 text-warning-700">
            {paymentService.isDemoMode() ? 'Demo mode' : 'Not integrated: no payment API'}
          </span>
        }
      />
      <div className="mb-4 grid gap-3 sm:grid-cols-3">
        <div className="card p-4"><p className="text-sm text-navy-500">Total transactions</p><p className="font-display text-xl font-bold text-navy-900">{rows.length}</p></div>
        <div className="card p-4"><p className="text-sm text-navy-500">Total volume</p><p className="font-display text-xl font-bold text-teal-600">{formatCurrency(total)}</p></div>
        <div className="card p-4"><p className="text-sm text-navy-500">Successful</p><p className="font-display text-xl font-bold text-success-600">{rows.filter((r) => String(r.status).toUpperCase() === 'SUCCESS').length}</p></div>
      </div>
      <DataTable columns={columns} rows={rows} loading={loading} rowKey={(r) => r.paymentId} emptyTitle="No transactions yet" />
    </div>
  )
}
