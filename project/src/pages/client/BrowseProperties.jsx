import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import PageHeader from '../../components/PageHeader'
import PropertyCard from '../../components/PropertyCard'
import Skeleton from '../../components/Skeleton'
import EmptyState from '../../components/EmptyState'
import Pagination from '../../components/Pagination'
import InquiryModal from '../../components/InquiryModal'
import VisitModal from '../../components/VisitModal'
import { propertyService } from '../../services/propertyService'
import { normalizeList } from '../../hooks/useFetch'
import { PROPERTY_STATUS } from '../../utils/helpers'
import { useEffect } from 'react'

const PAGE_SIZE = 9
const PROPERTY_TYPES = ['APARTMENT', 'HOUSE', 'VILLA', 'PLOT', 'COMMERCIAL', 'STUDIO']

export default function BrowseProperties() {
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState({ type: '', status: '', maxPrice: '', sort: 'newest' })
  const [showFilters, setShowFilters] = useState(false)
  const [page, setPage] = useState(1)
  const [inquiryProp, setInquiryProp] = useState(null)
  const [visitProp, setVisitProp] = useState(null)
  const [inquiryVisit, setInquiryVisit] = useState(null)

  useEffect(() => {
    let active = true
    setLoading(true)
    propertyService
      .list()
      .then((data) => active && setProperties(normalizeList(data)))
      .catch((err) => active && setError(err?.response?.data?.message || err?.message || 'Could not load properties.'))
      .finally(() => active && setLoading(false))
    return () => {
      active = false
    }
  }, [])

  const filtered = useMemo(() => {
    let list = [...properties]
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(
        (p) =>
          (p.title || '').toLowerCase().includes(q) ||
          (p.location || '').toLowerCase().includes(q),
      )
    }
    if (filters.type) list = list.filter((p) => String(p.type).toUpperCase() === filters.type)
    if (filters.status) list = list.filter((p) => String(p.status).toUpperCase() === filters.status)
    if (filters.maxPrice) list = list.filter((p) => Number(p.price) <= Number(filters.maxPrice))
    if (filters.sort === 'price-asc') list.sort((a, b) => a.price - b.price)
    else if (filters.sort === 'price-desc') list.sort((a, b) => b.price - a.price)
    return list
  }, [properties, search, filters])

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const onView = (p) => (window.location.hash = `#/client/properties/${p.id}`)

  return (
    <div>
      <PageHeader title="Browse Properties" subtitle="Discover available homes and spaces." />
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400" />
          <input
            className="input-field pl-9"
            placeholder="Search by location or title…"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setPage(1)
            }}
          />
        </div>
        <button
          className="btn-secondary"
          onClick={() => setShowFilters((s) => !s)}
        >
          <SlidersHorizontal className="h-4 w-4" /> Filters
        </button>
      </div>

      {showFilters && (
        <div className="mb-5 grid gap-3 card p-4 sm:grid-cols-4">
          <div>
            <label className="label-field">Property type</label>
            <select className="input-field" value={filters.type} onChange={(e) => setFilters((f) => ({ ...f, type: e.target.value }))}>
              <option value="">All</option>
              {PROPERTY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="label-field">Availability</label>
            <select className="input-field" value={filters.status} onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value }))}>
              <option value="">All</option>
              {Object.values(PROPERTY_STATUS).map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="label-field">Max price (₹)</label>
            <input type="number" className="input-field" value={filters.maxPrice} onChange={(e) => setFilters((f) => ({ ...f, maxPrice: e.target.value }))} placeholder="No limit" />
          </div>
          <div>
            <label className="label-field">Sort</label>
            <select className="input-field" value={filters.sort} onChange={(e) => setFilters((f) => ({ ...f, sort: e.target.value }))}>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      )}

      {error && <div className="mb-4 rounded-lg border border-error-200 bg-error-50 px-4 py-3 text-sm text-error-700">{error}</div>}

      {loading ? (
        <Skeleton count={6} />
      ) : pageItems.length === 0 ? (
        <EmptyState title="No properties match your search" description="Try adjusting filters or search terms." />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pageItems.map((p) => (
            <PropertyCard
              key={p.id}
              property={p}
              onView={onView}
              onInquire={(prop) => setInquiryProp(prop)}
              onSchedule={(prop) => setVisitProp(prop)}
            />
          ))}
        </div>
      )}

      {!loading && filtered.length > 0 && (
        <Pagination page={page} pageCount={pageCount} total={filtered.length} onPageChange={setPage} />
      )}

      <InquiryModal
        open={!!inquiryProp}
        onClose={() => setInquiryProp(null)}
        property={inquiryProp}
        onCreated={(created) => {
          const inquiryId = created?.inquiryId ?? created?.id
          if (inquiryId) setInquiryVisit({ property: inquiryProp, inquiryId })
        }}
      />
      <VisitModal
        open={!!visitProp || !!inquiryVisit}
        onClose={() => { setVisitProp(null); setInquiryVisit(null) }}
        property={inquiryVisit?.property || visitProp}
        inquiryId={inquiryVisit?.inquiryId}
      />
    </div>
  )
}
