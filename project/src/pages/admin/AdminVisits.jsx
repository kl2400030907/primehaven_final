import { useEffect, useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import PageHeader from '../../components/PageHeader'
import DataTable from '../../components/DataTable'
import Modal from '../../components/Modal'
import ConfirmDialog from '../../components/ConfirmDialog'
import Spinner from '../../components/Spinner'
import { Input } from '../../components/FormControls'
import { visitService } from '../../services/visitService'
import { propertyService } from '../../services/propertyService'
import { useToast } from '../../context/ToastContext'
import { normalizeList } from '../../hooks/useFetch'
import { formatDate } from '../../utils/helpers'
import { StatusBadge } from '../../components/Badge'

export default function AdminVisits() {
  const toast = useToast()
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [properties, setProperties] = useState({})
  const [editTarget, setEditTarget] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [visitDate, setVisitDate] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const refresh = () => {
    setLoading(true)
    visitService
      .list()
      .then((data) => {
        const list = normalizeList(data)
        setRows(list)
        const ids = [...new Set(list.map((r) => r.propertyId).filter(Boolean))]
        Promise.allSettled(ids.map((pid) => propertyService.get(pid))).then((results) => {
          const map = {}
          results.forEach((r, i) => r.status === 'fulfilled' && r.value && (map[ids[i]] = r.value))
          setProperties(map)
        })
      })
      .catch((err) => toast.error(err?.response?.data?.message || err?.message || 'Could not load visits.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    refresh()
  }, [toast])

  const updateVisit = async () => {
    if (!editTarget) return
    setSubmitting(true)
    try {
      await visitService.update(editTarget.id, {
        propertyId: editTarget.propertyId,
        visitDate: `${visitDate}:00`,
      })
      toast.success('Visit updated.')
      setEditTarget(null)
      refresh()
    } catch (err) {
      toast.error(err?.response?.data?.message || err?.message || 'Could not update visit.')
    } finally {
      setSubmitting(false)
    }
  }

  const cancelVisit = async () => {
    if (!deleteTarget) return
    setSubmitting(true)
    try {
      await visitService.remove(deleteTarget.id)
      toast.success('Visit cancelled.')
      setDeleteTarget(null)
      refresh()
    } catch (err) {
      toast.error(err?.response?.data?.message || err?.message || 'Could not cancel visit.')
    } finally {
      setSubmitting(false)
    }
  }

  const columns = [
    { key: 'id', label: 'ID', render: (r) => <span className="font-mono text-xs">#{r.id}</span> },
    { key: 'propertyId', label: 'Property', render: (r) => properties[r.propertyId]?.title || `#${r.propertyId}` },
    { key: 'userId', label: 'Client', render: (r) => `#${r.userId}` },
    { key: 'visitDate', label: 'Date', render: (r) => formatDate(r.visitDate || r.date) },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status || 'SCHEDULED'} /> },
    {
      key: 'actions',
      label: '',
      render: (r) => (
        <div className="flex justify-end gap-1">
          <button
            className="btn-ghost px-2"
            title="Update visit date"
            onClick={() => { setEditTarget(r); setVisitDate(String(r.visitDate || '').slice(0, 16)) }}
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button className="btn-ghost px-2 text-error-600" title="Cancel visit" onClick={() => setDeleteTarget(r)}>
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ),
    },
  ]

  return (
    <div>
      <PageHeader title="Visit Management" subtitle="All scheduled property visits." />
      <DataTable columns={columns} rows={rows} loading={loading} rowKey={(r) => r.id} emptyTitle="No visits scheduled" />
      <Modal
        open={!!editTarget}
        onClose={() => setEditTarget(null)}
        title="Update visit"
        footer={
          <>
            <button className="btn-secondary" onClick={() => setEditTarget(null)}>Cancel</button>
            <button className="btn-primary" onClick={updateVisit} disabled={submitting}>
              {submitting ? <Spinner size="sm" /> : 'Save'}
            </button>
          </>
        }
      >
        {editTarget && (
          <div className="space-y-3">
            <Input label="Visit date" type="datetime-local" value={visitDate} onChange={(e) => setVisitDate(e.target.value)} />
            <p className="text-xs text-navy-400">
              The backend stores the property and visit date only. Visit status and notes are not supported.
            </p>
          </div>
        )}
      </Modal>
      <ConfirmDialog
        open={!!deleteTarget}
        title="Cancel this visit?"
        message="This visit will be permanently removed from the backend."
        confirmText="Cancel visit"
        onConfirm={cancelVisit}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
