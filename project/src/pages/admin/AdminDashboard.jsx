import { useEffect, useState, useMemo } from 'react'
import { Users, Home, MessageSquare, CalendarClock, CreditCard, CheckCircle2, Building2 } from 'lucide-react'
import {
  ResponsiveContainer,
  BarChart, Bar,
  PieChart, Pie, Cell,
  LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts'
import PageHeader from '../../components/PageHeader'
import StatCard from '../../components/StatCard'
import { propertyService } from '../../services/propertyService'
import { inquiryService } from '../../services/inquiryService'
import { visitService } from '../../services/visitService'
import { normalizeList } from '../../hooks/useFetch'
import { PROPERTY_STATUS } from '../../utils/helpers'

const PIE_COLORS = ['#149b94', '#1f3a6e', '#f59e0b', '#ef4444', '#2bbab3', '#4a6faf']

export default function AdminDashboard() {
  const [data, setData] = useState({ properties: [], inquiries: [], visits: [] })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')
    Promise.allSettled([
      propertyService.list(),
      inquiryService.list(),
      visitService.list(),
    ]).then(([p, i, v]) => {
      if (!active) return
      if ([p, i, v].some((result) => result.status === 'rejected')) {
        setError('Some dashboard data could not be loaded. Check service access and try again.')
      }
      setData({
        properties: normalizeList(p.value),
        inquiries: normalizeList(i.value),
        visits: normalizeList(v.value),
      })
      setLoading(false)
    })
    return () => { active = false }
  }, [])

  const { properties, inquiries, visits } = data

  const byType = useMemo(() => {
    const m = {}
    properties.forEach((p) => { m[p.type || 'Unknown'] = (m[p.type || 'Unknown'] || 0) + 1 })
    return Object.entries(m).map(([name, value]) => ({ name, value }))
  }, [properties])

  const availability = useMemo(() => {
    const available = properties.filter((p) => String(p.status).toUpperCase() === PROPERTY_STATUS.AVAILABLE).length
    const sold = properties.filter((p) => String(p.status).toUpperCase() === PROPERTY_STATUS.SOLD).length
    const other = properties.length - available - sold
    return [
      { name: 'Available', value: available },
      { name: 'Sold', value: sold },
      { name: 'Other', value: other > 0 ? other : 0 },
    ].filter((d) => d.value > 0)
  }, [properties])

  const monthly = useMemo(() => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    const now = new Date()
    const buckets = Array.from({ length: 6 }).map((_, idx) => {
      const d = new Date(now.getFullYear(), now.getMonth() - (5 - idx), 1)
      return { key: `${d.getFullYear()}-${d.getMonth()}`, label: months[d.getMonth()], inquiries: 0, visits: 0 }
    })
    inquiries.forEach((r) => {
      const d = new Date(r.createdAt || r.createdDate)
      const key = `${d.getFullYear()}-${d.getMonth()}`
      const b = buckets.find((x) => x.key === key)
      if (b) b.inquiries += 1
    })
    visits.forEach((r) => {
      const d = new Date(r.visitDate || r.date || r.createdAt)
      const key = `${d.getFullYear()}-${d.getMonth()}`
      const b = buckets.find((x) => x.key === key)
      if (b) b.visits += 1
    })
    return buckets.map((b) => ({ name: b.label, inquiries: b.inquiries, visits: b.visits }))
  }, [inquiries, visits])

  return (
    <div>
      <PageHeader title="Admin Dashboard" subtitle="Platform-wide overview and analytics." />
      {error && <div className="mb-4 rounded-lg border border-error-200 bg-error-50 px-4 py-3 text-sm text-error-700">{error}</div>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Users} label="Total users" value="—" tone="navy" loading={loading} hint="awaiting API" />
        <StatCard icon={Home} label="Total properties" value={properties.length} tone="teal" loading={loading} />
        <StatCard icon={MessageSquare} label="Inquiries" value={inquiries.length} tone="warning" loading={loading} />
        <StatCard icon={CalendarClock} label="Visits" value={visits.length} tone="success" loading={loading} />
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={CheckCircle2} label="Available properties" value={properties.filter((p) => String(p.status).toUpperCase() === PROPERTY_STATUS.AVAILABLE).length} tone="success" loading={loading} />
        <StatCard icon={Building2} label="Clients / Agents" value="—" tone="navy" loading={loading} hint="awaiting API" />
        <StatCard icon={CreditCard} label="Transactions" value="—" hint="no payment API" tone="teal" loading={loading} />
        <StatCard icon={CreditCard} label="Total volume" value="—" hint="no payment API" tone="warning" loading={loading} />
        <StatCard icon={CheckCircle2} label="Successful volume" value="—" hint="no payment API" tone="success" loading={loading} />
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <div className="card p-5">
          <h3 className="font-display font-bold text-navy-900">Properties by type</h3>
          <div className="mt-3 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byType}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="value" fill="#149b94" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-5">
          <h3 className="font-display font-bold text-navy-900">Property availability</h3>
          <div className="mt-3 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={availability} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={3}>
                  {availability.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-5">
          <h3 className="font-display font-bold text-navy-900">Payments by status</h3>
          <div className="mt-3 grid h-64 place-items-center text-sm text-navy-400">
            Payments are not connected because the backend has no payment API.
          </div>
        </div>
        <div className="card p-5 lg:col-span-2">
          <h3 className="font-display font-bold text-navy-900">Monthly inquiries & visits (last 6 months)</h3>
          <div className="mt-3 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthly}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="inquiries" stroke="#149b94" strokeWidth={2} />
                <Line type="monotone" dataKey="visits" stroke="#1f3a6e" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
