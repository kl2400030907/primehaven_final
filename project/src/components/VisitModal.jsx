import { useState } from 'react'
import Modal from './Modal'
import { Input } from './FormControls'
import Spinner from './Spinner'
import { visitService } from '../services/visitService'
import { inquiryService } from '../services/inquiryService'
import { useToast } from '../context/ToastContext'

export default function VisitModal({ open, onClose, property, inquiryId, onCreated }) {
  const toast = useToast()
  const [date, setDate] = useState('')
  const [notes, setNotes] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const submit = async () => {
    if (!date) {
      toast.error('Please pick a visit date.')
      return
    }
    setSubmitting(true)
    try {
      const created = inquiryId
        ? await inquiryService.scheduleVisit(inquiryId, { visitDate: date })
        : await visitService.create({ propertyId: property?.id, visitDate: date })
      toast.success('Visit scheduled.')
      onCreated?.(created)
      setDate('')
      setNotes('')
      onClose()
    } catch (err) {
      toast.error(err?.response?.data?.message || err?.message || 'Could not schedule visit.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={inquiryId ? 'Schedule a visit for this inquiry' : 'Schedule a visit'}
      footer={
        <>
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={submit} disabled={submitting}>
            {submitting ? <Spinner size="sm" /> : 'Schedule visit'}
          </button>
        </>
      }
    >
      {property && (
        <div className="mb-4 rounded-lg border border-navy-100 bg-navy-50/50 px-4 py-3">
          <p className="font-semibold text-navy-900">{property.title}</p>
          <p className="text-sm text-navy-500">{property.location}</p>
        </div>
      )}
      <Input
        label="Preferred date"
        type="datetime-local"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <Input
        className="mt-3"
        label="Notes (optional)"
        placeholder="Any specific questions or requests"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        disabled
      />
      <p className="mt-1 text-xs text-navy-400">The backend does not currently store visit notes.</p>
    </Modal>
  )
}
