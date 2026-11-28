import { useEffect, useState } from 'react'
import { Search } from 'lucide-react'
import PageHeader from '../../components/PageHeader'
import DataTable from '../../components/DataTable'
import { Select } from '../../components/FormControls'
import { StatusBadge } from '../../components/Badge'
import { useAuth } from '../../context/AuthContext'
import { visitService } from '../../services/visitService'
import { propertyService } from '../../services/propertyService'
import { getClientPreviewHistory } from '../../services/demoData'
import { normalizeList } from '../../hooks/useFetch'
import { formatDate } from '../../utils/helpers'

export default function MyVisits() {
  const { user } = useAuth()
  const [rows, setRows] = useState([])
  const [previewRows, setPreviewRows] = useState([])
  const [properties, setProperties] = useState({})
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  useEffect(() => {
    let active = true
    setLoading(true)
    setRows([])
    setPreviewRows([])
    setProperties({})

    const loadVisits = async () => {
      try {
        let previews = []
        let visits = []

        try {
          previews = getClientPreviewHistory(user?.id).visits
            .filter((visit) => String(visit.userId) === String(user?.id))
        } catch (error) {
          console.error('Could not load account-scoped visit examples.', error)
        }

        if (user?.id) {
          try {
            const data = await visitService.byUser(user.id)
            visits = normalizeList(data)
              .filter((visit) => String(visit.userId) === String(user.id))
          } catch (error) {
            console.error('Could not load saved client visits.', error)
          }
        }

        if (!active) return
        setPreviewRows(previews)
        setRows(visits)

        const propertyIds = [...new Set(
          [...previews, ...visits]
            .filter((visit) => !visit.propertyTitle && visit.propertyId)
            .map((visit) => visit.propertyId),
        )]
        const propertyResults = await Promise.allSettled(
          propertyIds.map((propertyId) => propertyService.get(propertyId)),
        )

        if (!active) return

        const propertyMap = {}
        propertyResults.forEach((result, index) => {
          if (result.status === 'fulfilled' && result.value) {
            propertyMap[propertyIds[index]] = result.value
          } else if (result.status === 'rejected') {
            console.error('Could not load a visit property detail.', result.reason)
          }
        })
        setProperties(propertyMap)
      } catch (error) {
        console.error('Could not load the client visits page.', error)
      } finally {
        if (active) setLoading(false)
      }
    }

    loadVisits()
    return () => {
      active = false
    }
  }, [user?.id])

  const statuses = [...new Set([...rows, ...previewRows].map((row) => row.status).filter(Boolean))]
  const filterRows = (records) => records.filter((row) => {
    const property = properties[row.propertyId]
    const searchable = [
      row.id,
      row.visitId,
      row.propertyId,
      row.propertyTitle,
      row.propertyLocation,
      property?.title,
      property?.location,
      row.inquiryId,
      row.visitDate,
      row.status,
    ].join(' ').toLowerCase()
    return searchable.includes(search.trim().toLowerCase()) &&
      (!statusFilter || String(row.status).toUpperCase() === statusFilter)
  })

  const columns = [
    {
      key: 'id',
      label: 'Visit ID',
      render: (visit) => <span className="font-mono text-xs">#{visit.id}</span>,
    },
    {
      key: 'propertyId',
      label: 'Property',
      render: (visit) => {
        const property = properties[visit.propertyId]
        return (
          <div>
            <p className="font-medium text-navy-900">{visit.propertyTitle || property?.title || 'Property details unavailable'}</p>
            <p className="text-xs text-navy-500">Property #{visit.propertyId}</p>
            {(visit.propertyLocation || property?.location) && (
              <p className="text-xs text-navy-500">{visit.propertyLocation || property.location}</p>
            )}
          </div>
        )
      },
    },
    {
      key: 'related',
      label: 'Related',
      render: (visit) => visit.inquiryId ? `Inquiry #${visit.inquiryId}` : `Property #${visit.propertyId}`,
    },
    { key: 'date', label: 'Visit date', render: (visit) => formatDate(visit.visitDate) },
    { key: 'time', label: 'Visit time', render: (visit) => formatVisitTime(visit.visitDate) },
    {
      key: 'status',
      label: 'Status',
      render: (visit) => visit.status
        ? <StatusBadge status={visit.status} />
        : <span className="text-xs text-navy-400">Not provided by backend</span>,
    },
  ]

  return (
    <div>
      <PageHeader title="My Visits" subtitle="Property visits you've scheduled." />
      <div className="mb-5 grid gap-3 sm:grid-cols-[minmax(0,1fr)_12rem]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400" />
          <input
            className="input-field pl-9"
            aria-label="Search visits"
            placeholder="Search property or visit…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <Select aria-label="Filter visits by status" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
          <option value="">All statuses</option>
          {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
        </Select>
      </div>

      <section className="mb-8">
        <h2 className="mb-2 font-display text-lg font-bold text-navy-900">Saved visits</h2>
        <DataTable
          columns={columns}
          rows={filterRows(rows)}
          loading={loading}
          emptyTitle="No visits scheduled yet."
          emptyDescription="Your scheduled property visits will appear here."
        />
      </section>

      <section>
        <h2 className="mb-1 font-display text-lg font-bold text-navy-900">Visit examples</h2>
        <p className="mb-3 text-sm text-navy-500">
          Stored in this browser for this account only. These examples are not submitted to or saved by the backend.
        </p>
        <DataTable
          columns={columns}
          rows={filterRows(previewRows)}
          loading={loading}
          emptyTitle="No matching visit examples"
          emptyDescription="Try a different search or status filter."
        />
      </section>
    </div>
  )
}

function formatVisitTime(value) {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
}
