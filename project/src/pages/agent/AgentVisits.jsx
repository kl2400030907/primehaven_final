import { useEffect, useState } from 'react'
import PageHeader from '../../components/PageHeader'
import DataTable from '../../components/DataTable'
import EmptyState from '../../components/EmptyState'
import Modal from '../../components/Modal'
import { Input } from '../../components/FormControls'
import { visitService } from '../../services/visitService'
import { propertyService } from '../../services/propertyService'
import { useToast } from '../../context/ToastContext'
import { normalizeList } from '../../hooks/useFetch'
import { formatDate } from '../../utils/helpers'
import { StatusBadge } from '../../components/Badge'
import Spinner from '../../components/Spinner'

export default function AgentVisits() {
  const toast = useToast()
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [properties, setProperties] = useState({})
  const [editTarget, setEditTarget] = useState(null)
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
          results.forEach((r, i) => {
            if (r.status === 'fulfilled' && r.value) map[ids[i]] = r.value
          })
          setProperties(map)
        })
      })
      .catch((err) => toast.error(err?.response?.data?.message || err?.message || 'Could not load visits.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    refresh()
  }, [])

  const save = async () => {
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
      toast.error(err?.response?.data?.message || err?.message || 'Update failed.')
    } finally {
      setSubmitting(false)
    }
  }

  const columns = [
    { key: 'id', label: 'Visit ID', render: (r) => <span className="font-mono text-xs">#{r.id}</span> },
    { key: 'propertyId', label: 'Property', render: (r) => properties[r.propertyId]?.title || `#${r.propertyId}` },
    { key: 'userId', label: 'Client', render: (r) => `#${r.userId}` },
    { key: 'visitDate', label: 'Date', render: (r) => formatDate(r.visitDate || r.date) },
    { key: 'status', label: 'Status', render: () => <StatusBadge status="SCHEDULED" /> },
    {
      key: 'actions',
      label: '',
      render: (r) => (
        <button className="btn-secondary px-3 py-1.5 text-xs" onClick={() => { setEditTarget(r); setVisitDate(String(r.visitDate || '').slice(0, 16)) }}>
          Update
        </button>
      ),
    },
  ]

  return (
    <div>
      <PageHeader title="Visit Management" subtitle="Track and update scheduled property visits." />
      {rows.length === 0 && !loading ? (
        <EmptyState title="No visits" description="Scheduled visits on your properties will appear here." />
      ) : (
        <DataTable columns={columns} rows={rows} loading={loading} rowKey={(r) => r.id} />
      )}

      <Modal
        open={!!editTarget}
        onClose={() => setEditTarget(null)}
        title="Update visit"
        footer={
          <>
            <button className="btn-secondary" onClick={() => setEditTarget(null)}>Cancel</button>
            <button className="btn-primary" onClick={save} disabled={submitting}>
              {submitting ? <Spinner size="sm" /> : 'Save'}
            </button>
          </>
        }
      >
        {editTarget && (
          <div className="space-y-3">
            <div className="rounded-lg bg-navy-50 p-3 text-sm">
              <p className="font-medium text-navy-900">Scheduled</p>
              <p className="text-navy-600">{formatDate(editTarget.visitDate || editTarget.date)}</p>
            </div>
            <Input label="Visit date" type="datetime-local" value={visitDate} onChange={(e) => setVisitDate(e.target.value)} />
            <p className="text-xs text-navy-400">
              The backend stores the property and visit date only. Visit status and notes are not supported.
            </p>
          </div>
        )}
      </Modal>
    </div>
  )
}
