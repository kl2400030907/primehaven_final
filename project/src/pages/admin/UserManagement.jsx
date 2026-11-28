import { Search, AlertCircle } from 'lucide-react'
import { useState } from 'react'
import PageHeader from '../../components/PageHeader'
import EmptyState from '../../components/EmptyState'
import { RoleBadge } from '../../components/Badge'
import { ROLES } from '../../utils/helpers'

/**
 * User Management UI.
 *
 * The backend does not currently expose a user-listing endpoint to the admin
 * role through the API Gateway. This page is built and ready for integration —
 * when the endpoint is added, swap the demo rows for a call to userService.list().
 */
const DEMO_USERS = [
  { id: 1, username: 'arjun.mehta', email: 'arjun@example.com', role: ROLES.CLIENT, status: 'ACTIVE' },
  { id: 2, username: 'neha.rao', email: 'neha@example.com', role: ROLES.AGENT, status: 'ACTIVE' },
  { id: 3, username: 'vikram.s', email: 'vikram@example.com', role: ROLES.CLIENT, status: 'ACTIVE' },
]

export default function UserManagement({ roleFilter = null, title = 'User Management' }) {
  const [search, setSearch] = useState('')
  const [role, setRole] = useState(roleFilter || '')

  const filtered = DEMO_USERS.filter((u) => {
    if (role && u.role !== role) return false
    if (search) {
      const q = search.toLowerCase()
      return u.username.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
    }
    return true
  })

  return (
    <div>
      <PageHeader title={title} subtitle="Manage platform users and their status." />
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400" />
          <input className="input-field pl-9" placeholder="Search by name or email…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        {!roleFilter && (
          <select className="input-field sm:w-44" value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="">All roles</option>
            <option value={ROLES.CLIENT}>Clients</option>
            <option value={ROLES.AGENT}>Agents</option>
            <option value={ROLES.ADMIN}>Admins</option>
          </select>
        )}
      </div>
      <div className="mb-4 flex items-start gap-2 rounded-lg border border-warning-200 bg-warning-50 px-4 py-3 text-sm text-warning-700">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
        <span>
          Demo data shown — no user-list endpoint is available on the API Gateway yet.
          When the backend exposes user management, this view will reflect live accounts.
        </span>
      </div>
      {filtered.length === 0 ? (
        <EmptyState title="No users found" description="Try a different search or filter." />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-navy-100 bg-navy-50/50 text-xs uppercase tracking-wide text-navy-500">
              <tr>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-50">
              {filtered.map((u) => (
                <tr key={u.id} className="hover:bg-navy-50/40">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="grid h-8 w-8 place-items-center rounded-full bg-navy-700 text-xs font-semibold text-white">
                        {u.username[0].toUpperCase()}
                      </div>
                      <span className="font-medium text-navy-900">{u.username}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-navy-600">{u.email}</td>
                  <td className="px-4 py-3"><RoleBadge role={u.role} /></td>
                  <td className="px-4 py-3"><span className="badge bg-success-100 text-success-700">{u.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
