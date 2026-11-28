import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Pencil } from 'lucide-react'
import { useEffect, useState } from 'react'
import PageHeader from '../../components/PageHeader'
import { propertyService } from '../../services/propertyService'
import { inquiryService } from '../../services/inquiryService'
import { visitService } from '../../services/visitService'
import { useToast } from '../../context/ToastContext'
import { normalizeList } from '../../hooks/useFetch'
import Spinner from '../../components/Spinner'
import { StatusBadge } from '../../components/Badge'
import { formatCurrency, formatDate } from '../../utils/helpers'

export default function AgentPropertyDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const toast = useToast()
  const [property, setProperty] = useState(null)
  const [loading, setLoading] = useState(true)
  const [inquiries, setInquiries] = useState([])
  const [visits, setVisits] = useState([])

  useEffect(() => {
    if (!id) return
    setLoading(true)
    Promise.allSettled([
      propertyService.get(id),
      inquiryService.byProperty(id),
      visitService.byProperty(id),
    ]).then(([p, i, v]) => {
      if (p.status === 'fulfilled') setProperty(p.value)
      else toast.error('Could not load property.')
      if (i.status === 'fulfilled') setInquiries(normalizeList(i.value))
      if (v.status === 'fulfilled') setVisits(normalizeList(v.value))
      setLoading(false)
    })
  }, [id, toast])

  if (loading)
    return (
      <div className="flex justify-center py-20"><Spinner size="lg" /></div>
    )
  if (!property) return <p className="text-navy-600">Property not found.</p>

  return (
    <div>
      <button onClick={() => navigate(-1)} className="btn-ghost mb-4 -ml-2"><ArrowLeft className="h-4 w-4" /> Back</button>
      <PageHeader
        title={property.title}
        subtitle={property.location}
        actions={<Link to="/agent/properties" className="btn-secondary"><Pencil className="h-4 w-4" /> Manage</Link>}
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card overflow-hidden lg:col-span-2">
          <img src={property.imageUrl || 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1200'} alt={property.title} className="h-72 w-full object-cover" onError={(e) => (e.currentTarget.src = 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg')} />
          <div className="p-5">
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl font-bold text-teal-600">{formatCurrency(property.price)}</span>
              <StatusBadge status={property.status} />
            </div>
            <p className="mt-3 text-sm text-navy-600">{property.description || 'No description provided.'}</p>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs text-navy-500">
              <div className="rounded bg-navy-50 p-2">{property.type}</div>
              <div className="rounded bg-navy-50 p-2">{property.bedrooms ?? '—'} BHK</div>
              <div className="rounded bg-navy-50 p-2">{property.area ?? '—'} sqft</div>
            </div>
          </div>
        </div>
        <div className="space-y-5">
          <div className="card p-5">
            <h3 className="font-semibold text-navy-900">Inquiries ({inquiries.length})</h3>
            <div className="mt-3 space-y-2">
              {inquiries.slice(0, 4).map((q) => (
                <div key={q.id} className="rounded border border-navy-100 p-3 text-sm">
                  <p className="line-clamp-1 text-navy-700">{q.message}</p>
                  <p className="mt-1 text-xs text-navy-400">{formatDate(q.createdAt)}</p>
                </div>
              ))}
              {inquiries.length === 0 && <p className="text-sm text-navy-400">No inquiries yet.</p>}
            </div>
          </div>
          <div className="card p-5">
            <h3 className="font-semibold text-navy-900">Visits ({visits.length})</h3>
            <div className="mt-3 space-y-2">
              {visits.slice(0, 4).map((v) => (
                <div key={v.id} className="rounded border border-navy-100 p-3 text-sm">
                  <p className="text-navy-700">{formatDate(v.visitDate || v.date)}</p>
                  <StatusBadge status={v.status || 'SCHEDULED'} />
                </div>
              ))}
              {visits.length === 0 && <p className="text-sm text-navy-400">No visits scheduled.</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
