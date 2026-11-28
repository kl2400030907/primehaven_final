import { useState } from 'react'
import Modal from './Modal'
import { TextArea } from './FormControls'
import Spinner from './Spinner'
import { inquiryService } from '../services/inquiryService'
import { useToast } from '../context/ToastContext'

export default function InquiryModal({ open, onClose, property, onCreated }) {
  const toast = useToast()
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const submit = async () => {
    if (!message.trim()) {
      toast.error('Please enter a message.')
      return
    }
    setSubmitting(true)
    try {
      const payload = {
        propertyId: property?.id,
        message: message.trim(),
      }
      const created = await inquiryService.create(payload)
      toast.success('Inquiry submitted.')
      onCreated?.(created)
      setMessage('')
      onClose()
    } catch (err) {
      toast.error(err?.response?.data?.message || err?.message || 'Could not submit inquiry.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Submit an inquiry"
      footer={
        <>
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={submit} disabled={submitting}>
            {submitting ? <Spinner size="sm" /> : 'Submit inquiry'}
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
      <TextArea
        label="Message"
        placeholder="I'm interested in this property. Please share more details."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
    </Modal>
  )
}
