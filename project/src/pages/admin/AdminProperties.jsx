import { useEffect, useState } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import PageHeader from '../../components/PageHeader'
import DataTable from '../../components/DataTable'
import Modal from '../../components/Modal'
import PropertyForm from '../../components/PropertyForm'
import ConfirmDialog from '../../components/ConfirmDialog'
import { propertyService } from '../../services/propertyService'
import { useToast } from '../../context/ToastContext'
import { normalizeList } from '../../hooks/useFetch'
import { formatCurrency } from '../../utils/helpers'
import { StatusBadge } from '../../components/Badge'

export default function AdminProperties() {
  const toast = useToast()
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [editTarget, setEditTarget] = useState(null)
  const [createOpen, setCreateOpen] = useState(false)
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
  }, [toast])

  const save = async (payload) => {
    setSubmitting(true)
    try {
      if (editTarget) {
        await propertyService.update(editTarget.id, payload)
        toast.success('Property updated.')
      } else {
        await propertyService.create(payload)
        toast.success('Property added.')
      }
      setEditTarget(null)
      setCreateOpen(false)
      refresh()
    } catch (err) {
      toast.error(err?.response?.data?.message || err?.message || 'Could not save property.')
    } finally {
      setSubmitting(false)
    }
  }

  const remove = async () => {
    if (!deleteTarget) return
    setSubmitting(true)
    try {
      await propertyService.remove(deleteTarget.id)
      toast.success('Property deleted.')
      setDeleteTarget(null)
      refresh()
    } catch (err) {
      toast.error(err?.response?.data?.message || err?.message || 'Could not delete property.')
    } finally {
      setSubmitting(false)
    }
  }

  const columns = [
    { key: 'id', label: 'ID', render: (r) => <span className="font-mono text-xs">#{r.id}</span> },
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
          <button className="btn-ghost px-2" onClick={() => setEditTarget(r)} title="Edit"><Pencil className="h-4 w-4" /></button>
          <button className="btn-ghost px-2 text-error-600" onClick={() => setDeleteTarget(r)} title="Delete"><Trash2 className="h-4 w-4" /></button>
        </div>
      ),
    },
  ]

  return (
    <div>
      <PageHeader
        title="Property Management"
        subtitle="Monitor all property listings on the platform."
        actions={<button className="btn-primary" onClick={() => setCreateOpen(true)}><Plus className="h-4 w-4" /> Add property</button>}
      />
      <DataTable columns={columns} rows={rows} loading={loading} rowKey={(r) => r.id} emptyTitle="No properties listed yet" />
      <Modal
        open={createOpen || !!editTarget}
        onClose={() => { setCreateOpen(false); setEditTarget(null) }}
        title={editTarget ? 'Edit property' : 'Add property'}
        size="lg"
      >
        <PropertyForm
          initial={editTarget}
          submitting={submitting}
          onSubmit={save}
          onCancel={() => { setCreateOpen(false); setEditTarget(null) }}
        />
      </Modal>
      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete this property?"
        message={`${deleteTarget?.title || 'This property'} will be permanently removed.`}
        confirmText="Delete"
        onConfirm={remove}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
