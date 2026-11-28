import { useEffect, useState } from 'react'
import { Search } from 'lucide-react'
import PageHeader from '../../components/PageHeader'
import DataTable from '../../components/DataTable'
import { Select } from '../../components/FormControls'
import { StatusBadge } from '../../components/Badge'
import { useAuth } from '../../context/AuthContext'
import { inquiryService } from '../../services/inquiryService'
import { propertyService } from '../../services/propertyService'
import { getClientPreviewHistory } from '../../services/demoData'
import { normalizeList } from '../../hooks/useFetch'
import { formatDate } from '../../utils/helpers'

export default function MyInquiries() {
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

    const loadHistory = async () => {
      try {
        let previews = []
        let inquiries = []

        try {
          previews = getClientPreviewHistory(user?.id).inquiries
            .filter((inquiry) => String(inquiry.userId) === String(user?.id))
        } catch (error) {
          console.error('Could not load account-scoped inquiry examples.', error)
        }

        if (user?.id) {
          try {
            const data = await inquiryService.myInquiries()
            inquiries = normalizeList(data)
              .filter((inquiry) => String(inquiry.userId) === String(user.id))
          } catch (error) {
            console.error('Could not load saved client inquiries.', error)
          }
        }

        if (!active) return
        setPreviewRows(previews)
        setRows(inquiries)

        const propertyIds = [...new Set(
          [...previews, ...inquiries]
            .filter((inquiry) => !inquiry.propertyTitle && inquiry.propertyId)
            .map((inquiry) => inquiry.propertyId),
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
            console.error('Could not load an inquiry property detail.', result.reason)
          }
        })
        setProperties(propertyMap)
      } catch (error) {
        console.error('Could not load the client inquiry page.', error)
      } finally {
        if (active) setLoading(false)
      }
    }

    loadHistory()
    return () => {
      active = false
    }
  }, [user?.id])

  const statuses = [...new Set([...rows, ...previewRows].map((row) => row.status).filter(Boolean))]
  const filterRows = (records) => records.filter((row) => {
    const property = properties[row.propertyId]
    const searchable = [
      row.id,
      row.inquiryId,
      row.propertyId,
      row.propertyTitle,
      row.propertyLocation,
      property?.title,
      property?.location,
      row.message,
      row.status,
    ].join(' ').toLowerCase()
    return searchable.includes(search.trim().toLowerCase()) &&
      (!statusFilter || String(row.status).toUpperCase() === statusFilter)
  })

  const columns = [
    {
      key: 'id',
      label: 'Inquiry ID',
      render: (inquiry) => <span className="font-mono text-xs">#{inquiry.id}</span>,
    },
    {
      key: 'propertyId',
      label: 'Property',
      render: (inquiry) => {
        const property = properties[inquiry.propertyId]
        return (
          <div>
            <p className="font-medium text-navy-900">{inquiry.propertyTitle || property?.title || 'Property details unavailable'}</p>
            <p className="text-xs text-navy-500">Property #{inquiry.propertyId}</p>
            {(inquiry.propertyLocation || property?.location) && (
              <p className="text-xs text-navy-500">{inquiry.propertyLocation || property.location}</p>
            )}
          </div>
        )
      },
    },
    { key: 'message', label: 'Message', render: (inquiry) => <span className="whitespace-pre-wrap">{inquiry.message}</span> },
    { key: 'status', label: 'Status', render: (inquiry) => <StatusBadge status={inquiry.status} /> },
    { key: 'createdAt', label: 'Submitted', render: (inquiry) => formatDate(inquiry.createdAt) },
  ]

  return (
    <div>
      <PageHeader title="My Inquiries" subtitle="Inquiries you've submitted on properties." />
      <div className="mb-5 grid gap-3 sm:grid-cols-[minmax(0,1fr)_12rem]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400" />
          <input
            className="input-field pl-9"
            aria-label="Search inquiries"
            placeholder="Search property or message…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <Select aria-label="Filter inquiries by status" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
          <option value="">All statuses</option>
          {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
        </Select>
      </div>

      <section className="mb-8">
        <h2 className="mb-2 font-display text-lg font-bold text-navy-900">Saved inquiries</h2>
        <DataTable
          columns={columns}
          rows={filterRows(rows)}
          loading={loading}
          emptyTitle="No inquiries to display yet."
          emptyDescription="Your property inquiries will appear here once submitted."
        />
      </section>

      <section>
        <h2 className="mb-1 font-display text-lg font-bold text-navy-900">Inquiry examples</h2>
        <p className="mb-3 text-sm text-navy-500">
          Stored in this browser for this account only. These examples are not submitted to or saved by the backend.
        </p>
        <DataTable
          columns={columns}
          rows={filterRows(previewRows)}
          loading={loading}
          emptyTitle="No matching inquiry examples"
          emptyDescription="Try a different search or status filter."
        />
      </section>
    </div>
  )
}
