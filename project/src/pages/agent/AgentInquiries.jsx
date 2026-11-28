import { useEffect, useState } from 'react'
import PageHeader from '../../components/PageHeader'
import DataTable from '../../components/DataTable'
import EmptyState from '../../components/EmptyState'
import Modal from '../../components/Modal'
import { Select, TextArea } from '../../components/FormControls'
import { inquiryService } from '../../services/inquiryService'
import { propertyService } from '../../services/propertyService'
import { useToast } from '../../context/ToastContext'
import { normalizeList } from '../../hooks/useFetch'
import { formatDate, INQUIRY_STATUS } from '../../utils/helpers'
import { StatusBadge } from '../../components/Badge'
import Spinner from '../../components/Spinner'

export default function AgentInquiries() {
  const toast = useToast()
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [properties, setProperties] = useState({})
  const [editTarget, setEditTarget] = useState(null)
  const [status, setStatus] = useState(INQUIRY_STATUS.PENDING)
  const [response, setResponse] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const refresh = () => {
    setLoading(true)
    inquiryService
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
      .catch((err) => toast.error(err?.response?.data?.message || err?.message || 'Could not load inquiries.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    refresh()
  }, [])

  const saveStatus = async () => {
    if (!editTarget) return
    setSubmitting(true)
    try {
      await inquiryService.update(editTarget.id, { ...editTarget, status, response: response.trim() })
      toast.success('Inquiry updated.')
      setEditTarget(null)
      refresh()
    } catch (err) {
      toast.error(err?.response?.data?.message || err?.message || 'Update failed.')
    } finally {
      setSubmitting(false)
    }
  }

  const columns = [
    { key: 'id', label: 'Inquiry ID', render: (r) => <span className="font-mono text-xs">#{r.id}</span> },
    { key: 'propertyId', label: 'Property', render: (r) => properties[r.propertyId]?.title || `#${r.propertyId}` },
    { key: 'userId', label: 'Client', render: (r) => `#${r.userId}` },
    { key: 'message', label: 'Message', render: (r) => <span className="line-clamp-1 max-w-xs">{r.message}</span> },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'createdAt', label: 'Created', render: (r) => formatDate(r.createdAt) },
    {
      key: 'actions',
      label: '',
      render: (r) => (
        <button className="btn-secondary px-3 py-1.5 text-xs" onClick={() => { setEditTarget(r); setStatus(r.status || INQUIRY_STATUS.PENDING); setResponse(r.response || '') }}>
          Update
        </button>
      ),
    },
  ]

  return (
    <div>
      <PageHeader title="Inquiries" subtitle="Review and respond to client inquiries." />
      {rows.length === 0 && !loading ? (
        <EmptyState title="No inquiries" description="Inquiries on your properties will appear here." />
      ) : (
        <DataTable columns={columns} rows={rows} loading={loading} rowKey={(r) => r.id} />
      )}

      <Modal
        open={!!editTarget}
        onClose={() => setEditTarget(null)}
        title="Update inquiry"
        footer={
          <>
            <button className="btn-secondary" onClick={() => setEditTarget(null)}>Cancel</button>
            <button className="btn-primary" onClick={saveStatus} disabled={submitting}>
              {submitting ? <Spinner size="sm" /> : 'Save'}
            </button>
          </>
        }
      >
        {editTarget && (
          <div className="space-y-3">
            <div className="rounded-lg bg-navy-50 p-3 text-sm">
              <p className="font-medium text-navy-900">Message</p>
              <p className="text-navy-600">{editTarget.message}</p>
            </div>
            <Select label="Status" value={status} onChange={(e) => setStatus(e.target.value)}>
              {Object.values(INQUIRY_STATUS).map((s) => <option key={s} value={s}>{s}</option>)}
            </Select>
            <TextArea label="Response" value={response} onChange={(e) => setResponse(e.target.value)} placeholder="Your reply to the client…" disabled />
            <p className="text-xs text-navy-400">The backend stores inquiry status and message only; response text is not supported.</p>
          </div>
        )}
      </Modal>
    </div>
  )
}
