import { MapPin, Bath, Maximize, Eye } from 'lucide-react'
import { formatCurrency } from '../utils/helpers'
import { StatusBadge } from './Badge'

const FALLBACK_IMG =
  'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=900'

export default function PropertyCard({ property, onView, onInquire, onSchedule }) {
  const p = property
  const img = p.imageUrl || p.image || (Array.isArray(p.images) && p.images[0]) || FALLBACK_IMG
  return (
    <div className="group card overflow-hidden transition hover:shadow-cardhover">
      <div className="relative h-48 overflow-hidden bg-navy-100">
        <img
          src={img}
          alt={p.title || 'Property'}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMG
          }}
        />
        <div className="absolute left-3 top-3">
          <StatusBadge status={p.status} />
        </div>
        {p.type && (
          <span className="absolute right-3 top-3 badge bg-white/90 text-navy-700 backdrop-blur">
            {p.type}
          </span>
        )}
      </div>
      <div className="p-4">
        <h3 className="line-clamp-1 font-display text-base font-bold text-navy-900">
          {p.title || 'Untitled property'}
        </h3>
        <p className="mt-1 flex items-center gap-1 text-sm text-navy-500">
          <MapPin className="h-3.5 w-3.5" /> {p.location || 'Location not specified'}
        </p>
        <div className="mt-3 flex items-center justify-between">
          <span className="font-display text-lg font-bold text-teal-600">
            {formatCurrency(p.price)}
          </span>
          <div className="flex items-center gap-3 text-xs text-navy-400">
            {p.bedrooms != null && <span>{p.bedrooms} BHK</span>}
            {p.bathrooms != null && (
              <span className="flex items-center gap-0.5">
                <Bath className="h-3 w-3" /> {p.bathrooms}
              </span>
            )}
            {p.area != null && (
              <span className="flex items-center gap-0.5">
                <Maximize className="h-3 w-3" /> {p.area}
              </span>
            )}
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          <button className="btn-secondary flex-1 px-3 py-2 text-xs" onClick={() => onView?.(p)}>
            <Eye className="h-3.5 w-3.5" /> View
          </button>
          {onInquire && (
            <button className="btn-ghost flex-1 px-3 py-2 text-xs" onClick={() => onInquire?.(p)}>
              Inquire
            </button>
          )}
          {onSchedule && (
            <button className="btn-primary flex-1 px-3 py-2 text-xs" onClick={() => onSchedule?.(p)}>
              Visit
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
