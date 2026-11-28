import { useEffect, useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import PageHeader from '../../components/PageHeader'
import DataTable from '../../components/DataTable'
import Modal from '../../components/Modal'
import ConfirmDialog from '../../components/ConfirmDialog'
import Spinner from '../../components/Spinner'
import { Select, TextArea } from '../../components/FormControls'
import { inquiryService } from '../../services/inquiryService'
import { propertyService } from '../../services/propertyService'
import { useToast } from '../../context/ToastContext'
import { normalizeList } from '../../hooks/useFetch'
import { formatDate, INQUIRY_STATUS } from '../../utils/helpers'
import { StatusBadge } from '../../components/Badge'

export default function AdminInquiries() {
  const toast = useToast()
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [properties, setProperties] = useState({})
  const [editTarget, setEditTarget] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [status, setStatus] = useState(INQUIRY_STATUS.PENDING)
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
          results.forEach((r, i) => r.status === 'fulfilled' && r.value && (map[ids[i]] = r.value))
          setProperties(map)
        })
      })
      .catch((err) => toast.error(err?.response?.data?.message || err?.message || 'Could not load inquiries.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    refresh()
  }, [toast])

  const updateInquiry = async () => {
    if (!editTarget) return
    setSubmitting(true)
    try {
      await inquiryService.update(editTarget.id, { ...editTarget, status })
      toast.success('Inquiry updated.')
      setEditTarget(null)
      refresh()
    } catch (err) {
      toast.error(err?.response?.data?.message || err?.message || 'Could not update inquiry.')
    } finally {
      setSubmitting(false)
    }
  }

  const deleteInquiry = async () => {
    if (!deleteTarget) return
    setSubmitting(true)
    try {
      await inquiryService.remove(deleteTarget.id)
      toast.success('Inquiry deleted.')
      setDeleteTarget(null)
      refresh()
    } catch (err) {
      toast.error(err?.response?.data?.message || err?.message || 'Could not delete inquiry.')
    } finally {
      setSubmitting(false)
    }
  }

  const columns = [
    { key: 'id', label: 'ID', render: (r) => <span className="font-mono text-xs">#{r.id}</span> },
    { key: 'propertyId', label: 'Property', render: (r) => properties[r.propertyId]?.title || `#${r.propertyId}` },
    { key: 'userId', label: 'Client', render: (r) => `#${r.userId}` },
    { key: 'message', label: 'Message', render: (r) => <span className="line-clamp-1 max-w-xs">{r.message}</span> },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'createdAt', label: 'Created', render: (r) => formatDate(r.createdAt) },
    {
      key: 'actions',
      label: '',
      render: (r) => (
        <div className="flex justify-end gap-1">
          <button
            className="btn-ghost px-2"
            title="Update status"
            onClick={() => { setEditTarget(r); setStatus(r.status || INQUIRY_STATUS.PENDING) }}
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button className="btn-ghost px-2 text-error-600" title="Delete inquiry" onClick={() => setDeleteTarget(r)}>
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ),
    },
  ]

  return (
    <div>
      <PageHeader title="Inquiry Management" subtitle="All client inquiries across the platform." />
      <DataTable columns={columns} rows={rows} loading={loading} rowKey={(r) => r.id} emptyTitle="No inquiries yet" />
      <Modal
        open={!!editTarget}
        onClose={() => setEditTarget(null)}
        title="Update inquiry"
        footer={
          <>
            <button className="btn-secondary" onClick={() => setEditTarget(null)}>Cancel</button>
            <button className="btn-primary" onClick={updateInquiry} disabled={submitting}>
              {submitting ? <Spinner size="sm" /> : 'Save'}
            </button>
          </>
        }
      >
        {editTarget && (
          <div className="space-y-3">
            <p className="rounded-lg bg-navy-50 p-3 text-sm text-navy-600">{editTarget.message}</p>
            <Select label="Status" value={status} onChange={(e) => setStatus(e.target.value)}>
              {Object.values(INQUIRY_STATUS).map((value) => <option key={value} value={value}>{value}</option>)}
            </Select>
            <TextArea label="Response" value="" placeholder="Response text is not supported by the backend." disabled />
          </div>
        )}
      </Modal>
      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete this inquiry?"
        message="This inquiry will be permanently removed."
        confirmText="Delete"
        onConfirm={deleteInquiry}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
