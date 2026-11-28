import { useEffect, useMemo, useState } from 'react'
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  PieChart, Pie, Cell,
} from 'recharts'
import PageHeader from '../../components/PageHeader'
import { propertyService } from '../../services/propertyService'
import { inquiryService } from '../../services/inquiryService'
import { visitService } from '../../services/visitService'
import { normalizeList } from '../../hooks/useFetch'

const COLORS = ['#149b94', '#1f3a6e', '#f59e0b', '#ef4444', '#2bbab3', '#4a6faf']

export default function ReportsAnalytics() {
  const [data, setData] = useState({ properties: [], inquiries: [], visits: [] })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setError('')
    Promise.allSettled([
      propertyService.list(),
      inquiryService.list(),
      visitService.list(),
    ]).then(([p, i, v]) => {
      if ([p, i, v].some((result) => result.status === 'rejected')) {
        setError('Some report data could not be loaded. Check service access and try again.')
      }
      setData({
        properties: normalizeList(p.value),
        inquiries: normalizeList(i.value),
        visits: normalizeList(v.value),
      })
      setLoading(false)
    })
  }, [])

  const byType = useMemo(() => {
    const m = {}
    data.properties.forEach((p) => { m[p.type || 'Unknown'] = (m[p.type || 'Unknown'] || 0) + 1 })
    return Object.entries(m).map(([name, value]) => ({ name, value }))
  }, [data.properties])

  const statusPie = useMemo(() => {
    const m = {}
    data.properties.forEach((p) => { const s = String(p.status || 'UNKNOWN').toUpperCase(); m[s] = (m[s] || 0) + 1 })
    return Object.entries(m).map(([name, value]) => ({ name, value }))
  }, [data.properties])

  return (
    <div>
      <PageHeader title="Reports & Analytics" subtitle="Platform performance insights." />
      {error && <div className="mb-4 rounded-lg border border-error-200 bg-error-50 px-4 py-3 text-sm text-error-700">{error}</div>}
      <div className="mb-5 grid gap-4 sm:grid-cols-4">
        <div className="card p-4"><p className="text-sm text-navy-500">Properties</p><p className="font-display text-xl font-bold text-navy-900">{loading ? '—' : data.properties.length}</p></div>
        <div className="card p-4"><p className="text-sm text-navy-500">Inquiries</p><p className="font-display text-xl font-bold text-navy-900">{loading ? '—' : data.inquiries.length}</p></div>
        <div className="card p-4"><p className="text-sm text-navy-500">Visits</p><p className="font-display text-xl font-bold text-navy-900">{loading ? '—' : data.visits.length}</p></div>
        <div className="card p-4"><p className="text-sm text-navy-500">Payment volume</p><p className="font-display text-xl font-bold text-teal-600">{loading ? '—' : 'Not integrated'}</p></div>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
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
          <h3 className="font-display font-bold text-navy-900">Property status distribution</h3>
          <div className="mt-3 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={statusPie} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={3}>
                  {statusPie.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-5 lg:col-span-2">
          <h3 className="font-display font-bold text-navy-900">Payment statistics</h3>
          <div className="mt-3 grid h-64 place-items-center text-sm text-navy-400">
            Payments are not connected because the backend has no payment API.
          </div>
        </div>
      </div>
    </div>
  )
}
