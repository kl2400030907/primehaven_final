import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, MapPin, Bath, Maximize, Building, Calendar, MessageSquare, CreditCard } from 'lucide-react'
import { propertyService } from '../../services/propertyService'
import { useToast } from '../../context/ToastContext'
import { StatusBadge } from '../../components/Badge'
import Spinner from '../../components/Spinner'
import InquiryModal from '../../components/InquiryModal'
import VisitModal from '../../components/VisitModal'
import { formatCurrency } from '../../utils/helpers'

const GALLERY = [
  'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg?auto=compress&cs=tinysrgb&w=1200',
]

export default function PropertyDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const toast = useToast()
  const [property, setProperty] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeImg, setActiveImg] = useState(0)
  const [inquiryOpen, setInquiryOpen] = useState(false)
  const [visitOpen, setVisitOpen] = useState(false)
  const [inquiryVisit, setInquiryVisit] = useState(null)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    propertyService
      .get(id)
      .then((data) => {
        setProperty(data)
        // Build gallery from API if provided, else fallback set.
        const imgs = Array.isArray(data?.images) && data.images.length ? data.images : data.imageUrl ? [data.imageUrl] : GALLERY
        setProperty((p) => ({ ...p, _gallery: imgs }))
      })
      .catch((err) => toast.error(err?.response?.data?.message || err?.message || 'Could not load property details.'))
      .finally(() => setLoading(false))
  }, [id, toast])

  const images = property?._gallery?.length ? property._gallery : GALLERY

  if (loading)
    return (
      <div className="flex items-center justify-center py-20 text-navy-400">
        <Spinner size="lg" />
      </div>
    )
  if (!property)
    return (
      <div className="card p-10 text-center">
        <p className="text-navy-600">Property not found.</p>
        <Link className="btn-primary mt-4" to="/client/properties">Back to properties</Link>
      </div>
    )

  return (
    <div>
      <button onClick={() => navigate(-1)} className="btn-ghost mb-4 -ml-2">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="card overflow-hidden">
            <img src={images[activeImg]} alt={property.title} className="h-80 w-full object-cover" onError={(e) => (e.currentTarget.src = GALLERY[0])} />
            <div className="flex gap-2 p-3">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`h-16 w-24 overflow-hidden rounded-lg border-2 ${i === activeImg ? 'border-teal-500' : 'border-transparent'}`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" onError={(e) => (e.currentTarget.src = GALLERY[0])} />
                </button>
              ))}
            </div>
          </div>
          <div className="card mt-5 p-5">
            <h2 className="font-display text-lg font-bold text-navy-900">Description</h2>
            <p className="mt-2 text-sm leading-relaxed text-navy-600">
              {property.description || 'No description provided for this property yet.'}
            </p>
          </div>
        </div>
        <div className="space-y-5">
          <div className="card p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h1 className="font-display text-xl font-bold text-navy-900">{property.title}</h1>
                <p className="mt-1 flex items-center gap-1 text-sm text-navy-500">
                  <MapPin className="h-4 w-4" /> {property.location || 'Location not specified'}
                </p>
              </div>
              <StatusBadge status={property.status} />
            </div>
            <p className="mt-4 font-display text-2xl font-bold text-teal-600">{formatCurrency(property.price)}</p>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs text-navy-500">
              <div className="rounded-lg bg-navy-50 p-2">
                <Building className="mx-auto mb-1 h-4 w-4 text-navy-400" />
                {property.type || '—'}
              </div>
              <div className="rounded-lg bg-navy-50 p-2">
                <Bath className="mx-auto mb-1 h-4 w-4 text-navy-400" />
                {property.bathrooms ?? '—'} bath
              </div>
              <div className="rounded-lg bg-navy-50 p-2">
                <Maximize className="mx-auto mb-1 h-4 w-4 text-navy-400" />
                {property.area ?? '—'} sqft
              </div>
            </div>
          </div>
          <div className="card p-5">
            <h3 className="font-semibold text-navy-900">Take the next step</h3>
            <div className="mt-3 space-y-2">
              <button className="btn-primary w-full" onClick={() => setInquiryOpen(true)}>
                <MessageSquare className="h-4 w-4" /> Submit inquiry
              </button>
              <button className="btn-secondary w-full" onClick={() => setVisitOpen(true)}>
                <Calendar className="h-4 w-4" /> Schedule visit
              </button>
              <button className="btn-secondary w-full cursor-not-allowed opacity-60" disabled>
                <CreditCard className="h-4 w-4" /> Payments unavailable
              </button>
              <p className="text-center text-xs text-navy-400">
                Online payment processing is not configured. No payment will be initiated.
              </p>
            </div>
          </div>
        </div>
      </div>
      <InquiryModal
        open={inquiryOpen}
        onClose={() => setInquiryOpen(false)}
        property={property}
        onCreated={(created) => setInquiryVisit(created?.inquiryId ?? created?.id)}
      />
      <VisitModal
        open={visitOpen || !!inquiryVisit}
        onClose={() => { setVisitOpen(false); setInquiryVisit(null) }}
        property={property}
        inquiryId={inquiryVisit}
      />
    </div>
  )
}
