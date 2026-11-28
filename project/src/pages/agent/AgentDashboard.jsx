import { useEffect, useState } from 'react'
import { Home, CheckCircle2, XCircle, MessageSquare, CalendarClock, CreditCard, Wallet } from 'lucide-react'
import PageHeader from '../../components/PageHeader'
import StatCard from '../../components/StatCard'
import { propertyService } from '../../services/propertyService'
import { inquiryService } from '../../services/inquiryService'
import { visitService } from '../../services/visitService'
import { normalizeList } from '../../hooks/useFetch'
import { PROPERTY_STATUS } from '../../utils/helpers'

export default function AgentDashboard() {
  const [stats, setStats] = useState({ total: null, available: null, sold: null, inquiries: null, visits: null })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    setLoading(true)

    const loadDashboard = async () => {
      try {
        const [properties, inquiries, visits] = await Promise.all([
          loadList('properties', () => propertyService.list()),
          loadList('inquiries', () => inquiryService.list()),
          loadList('visits', () => visitService.list()),
        ])

        if (!active) return

        setStats({
          total: properties.ok ? properties.rows.length : null,
          available: properties.ok
            ? properties.rows.filter((property) => String(property.status).toUpperCase() === PROPERTY_STATUS.AVAILABLE).length
            : null,
          sold: properties.ok
            ? properties.rows.filter((property) => ['SOLD', 'UNAVAILABLE'].includes(String(property.status).toUpperCase())).length
            : null,
          inquiries: inquiries.ok ? inquiries.rows.length : null,
          visits: visits.ok ? visits.rows.length : null,
        })
      } catch (error) {
        console.error('Could not calculate agent dashboard statistics.', error)
        if (active) {
          setStats({ total: null, available: null, sold: null, inquiries: null, visits: null })
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    loadDashboard()
    return () => {
      active = false
    }
  }, [])

  return (
    <div>
      <PageHeader title="Agent Dashboard" subtitle="Your portfolio activity at a glance." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <StatCard icon={Home} label="Total properties" value={stats.total ?? '—'} tone="navy" loading={loading} />
        <StatCard icon={CheckCircle2} label="Available" value={stats.available ?? '—'} tone="success" loading={loading} />
        <StatCard icon={XCircle} label="Sold / Unavailable" value={stats.sold ?? '—'} tone="error" loading={loading} />
        <StatCard icon={MessageSquare} label="Inquiries" value={stats.inquiries ?? '—'} tone="teal" loading={loading} />
        <StatCard icon={CalendarClock} label="Scheduled visits" value={stats.visits ?? '—'} tone="warning" loading={loading} />
        <StatCard icon={CreditCard} label="Transactions" value="—" hint="no payment API" tone="teal" loading={loading} />
        <StatCard icon={Wallet} label="Payment volume" value="—" hint="no payment API" tone="success" loading={loading} />
      </div>
      <div className="mt-6 card p-5">
        <h3 className="font-display text-lg font-bold text-navy-900">Quick actions</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <a href="#/agent/properties/new" className="rounded-lg border border-navy-100 p-4 text-sm font-medium text-navy-700 transition hover:border-teal-300 hover:bg-teal-50">Add a property</a>
          <a href="#/agent/properties" className="rounded-lg border border-navy-100 p-4 text-sm font-medium text-navy-700 transition hover:border-teal-300 hover:bg-teal-50">Manage properties</a>
          <a href="#/agent/inquiries" className="rounded-lg border border-navy-100 p-4 text-sm font-medium text-navy-700 transition hover:border-teal-300 hover:bg-teal-50">Review inquiries</a>
        </div>
      </div>
    </div>
  )
}

async function loadList(label, request) {
  try {
    return { ok: true, rows: normalizeList(await request()) }
  } catch (error) {
    console.error(`Could not load agent dashboard ${label}.`, error)
    return { ok: false, rows: [] }
  }
}
