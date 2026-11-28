import { useEffect, useState } from 'react'
import { Home, MessageSquare, CalendarClock, CreditCard, Wallet } from 'lucide-react'
import PageHeader from '../../components/PageHeader'
import StatCard from '../../components/StatCard'
import { propertyService } from '../../services/propertyService'
import { useAuth } from '../../context/AuthContext'
import { normalizeList } from '../../hooks/useFetch'
import { PROPERTY_STATUS } from '../../utils/helpers'

export default function ClientDashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState({ properties: 0 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')
    propertyService.list().then((data) => {
      if (!active) return
      const properties = normalizeList(data)
      setStats({
        properties: properties.filter((property) => String(property.status).toUpperCase() === PROPERTY_STATUS.AVAILABLE).length,
      })
      setLoading(false)
    }).catch(() => {
      if (active) {
        setError('Could not load properties from the backend.')
        setLoading(false)
      }
    })
    return () => {
      active = false
    }
  }, [user?.id])

  return (
    <div>
      <PageHeader title={`Welcome, ${user?.username || 'Client'}`} subtitle="Here's your activity at a glance." />
      {error && <div className="mb-4 rounded-lg border border-error-200 bg-error-50 px-4 py-3 text-sm text-error-700">{error}</div>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <StatCard icon={Home} label="Properties available" value={stats.properties} tone="navy" loading={loading} />
        <StatCard icon={MessageSquare} label="My inquiries" value="—" hint="view inquiry history" tone="teal" loading={loading} />
        <StatCard icon={CalendarClock} label="Upcoming visits" value="—" hint="view visit history" tone="warning" loading={loading} />
        <StatCard icon={CreditCard} label="Payments made" value="—" hint="no payment API" tone="success" loading={loading} />
        <StatCard icon={Wallet} label="Total paid" value="—" hint="no payment API" tone="teal" loading={loading} />
      </div>
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <div className="card p-5">
          <h3 className="font-display text-lg font-bold text-navy-900">Getting started</h3>
          <ul className="mt-3 space-y-3 text-sm text-navy-600">
            <li className="flex items-start gap-2"><Home className="mt-0.5 h-4 w-4 text-teal-600" /> Browse available properties and view details.</li>
            <li className="flex items-start gap-2"><MessageSquare className="mt-0.5 h-4 w-4 text-teal-600" /> Submit inquiries to agents.</li>
            <li className="flex items-start gap-2"><CalendarClock className="mt-0.5 h-4 w-4 text-teal-600" /> Schedule visits for properties you love.</li>
            <li className="flex items-start gap-2"><CreditCard className="mt-0.5 h-4 w-4 text-teal-600" /> Review transaction previews; online payments are not configured.</li>
          </ul>
        </div>
        <div className="card p-5">
          <h3 className="font-display text-lg font-bold text-navy-900">Quick links</h3>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <a href="#/client/properties" className="rounded-lg border border-navy-100 p-4 text-sm font-medium text-navy-700 transition hover:border-teal-300 hover:bg-teal-50">Browse properties</a>
            <a href="#/client/inquiries" className="rounded-lg border border-navy-100 p-4 text-sm font-medium text-navy-700 transition hover:border-teal-300 hover:bg-teal-50">My inquiries</a>
            <a href="#/client/visits" className="rounded-lg border border-navy-100 p-4 text-sm font-medium text-navy-700 transition hover:border-teal-300 hover:bg-teal-50">My visits</a>
            <a href="#/client/payments" className="rounded-lg border border-navy-100 p-4 text-sm font-medium text-navy-700 transition hover:border-teal-300 hover:bg-teal-50">Payments</a>
          </div>
        </div>
      </div>
    </div>
  )
}
