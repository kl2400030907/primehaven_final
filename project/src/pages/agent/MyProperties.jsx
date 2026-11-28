import { useEffect, useState } from 'react'
import { Pencil, Trash2, Plus, Eye } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeader from '../../components/PageHeader'
import DataTable from '../../components/DataTable'
import EmptyState from '../../components/EmptyState'
import ConfirmDialog from '../../components/ConfirmDialog'
import Modal from '../../components/Modal'
import PropertyForm from '../../components/PropertyForm'
import { propertyService } from '../../services/propertyService'
import { useToast } from '../../context/ToastContext'
import { normalizeList } from '../../hooks/useFetch'
import { formatCurrency } from '../../utils/helpers'
import { StatusBadge } from '../../components/Badge'

export default function MyProperties() {
  const toast = useToast()
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [editTarget, setEditTarget] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const refresh = () => {
    setLoading(true)
    propertyService
      .list()
      .then((data) => setRows(normalizeList(data)))
      .catch((err) => toast.error(err?.response?.data?.message || err?.message || 'Could not load properties.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    refresh()
  }, [])

  const onEditSubmit = async (payload) => {
    if (!editTarget) return
    setSubmitting(true)
    try {
      await propertyService.update(editTarget.id, payload)
      toast.success('Property updated.')
      setEditTarget(null)
      refresh()
    } catch (err) {
      toast.error(err?.response?.data?.message || err?.message || 'Update failed.')
    } finally {
      setSubmitting(false)
    }
  }

  const onDelete = async () => {
    if (!deleteTarget) return
    setSubmitting(true)
    try {
      await propertyService.remove(deleteTarget.id)
      toast.success('Property deleted.')
      setDeleteTarget(null)
      refresh()
    } catch (err) {
      toast.error(err?.response?.data?.message || err?.message || 'Delete failed.')
    } finally {
      setSubmitting(false)
    }
  }

  const columns = [
    { key: 'title', label: 'Title', render: (r) => <span className="font-medium text-navy-900">{r.title}</span> },
    { key: 'location', label: 'Location' },
    { key: 'price', label: 'Price', render: (r) => formatCurrency(r.price) },
    { key: 'type', label: 'Type' },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    {
      key: 'actions',
      label: '',
      render: (r) => (
        <div className="flex justify-end gap-1">
          <Link to={`/agent/properties/${r.id}`} className="btn-ghost px-2" title="View"><Eye className="h-4 w-4" /></Link>
          <button className="btn-ghost px-2" onClick={() => setEditTarget(r)} title="Edit"><Pencil className="h-4 w-4" /></button>
          <button className="btn-ghost px-2 text-error-600" onClick={() => setDeleteTarget(r)} title="Delete"><Trash2 className="h-4 w-4" /></button>
        </div>
      ),
    },
  ]

  return (
    <div>
      <PageHeader
        title="My Properties"
        subtitle="Manage your listed properties."
        actions={
          <Link to="/agent/properties/new" className="btn-primary"><Plus className="h-4 w-4" /> Add property</Link>
        }
      />
      {rows.length === 0 && !loading ? (
        <EmptyState
          title="No properties yet"
          description="Add your first property to start receiving inquiries."
          action={<Link to="/agent/properties/new" className="btn-primary"><Plus className="h-4 w-4" /> Add property</Link>}
        />
      ) : (
        <DataTable columns={columns} rows={rows} loading={loading} rowKey={(r) => r.id} />
      )}

      <Modal open={!!editTarget} onClose={() => setEditTarget(null)} title="Edit property" size="lg">
        <PropertyForm initial={editTarget} submitting={submitting} onSubmit={onEditSubmit} onCancel={() => setEditTarget(null)} />
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete this property?"
        message={`${deleteTarget?.title || 'This property'} will be permanently removed.`}
        confirmText="Delete"
        onConfirm={onDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
