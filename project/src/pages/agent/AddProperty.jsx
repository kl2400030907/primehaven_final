import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PageHeader from '../../components/PageHeader'
import PropertyForm from '../../components/PropertyForm'
import { propertyService } from '../../services/propertyService'
import { useToast } from '../../context/ToastContext'

export default function AddProperty() {
  const navigate = useNavigate()
  const toast = useToast()
  const [submitting, setSubmitting] = useState(false)

  const onSubmit = async (payload) => {
    setSubmitting(true)
    try {
      await propertyService.create(payload)
      toast.success('Property added.')
      navigate('/agent/properties')
    } catch (err) {
      toast.error(err?.response?.data?.message || err?.message || 'Could not add property.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="max-w-3xl">
      <PageHeader title="Add Property" subtitle="List a new property for clients to discover." />
      <div className="card p-6">
        <PropertyForm submitting={submitting} onSubmit={onSubmit} onCancel={() => navigate('/agent/properties')} />
      </div>
    </div>
  )
}
