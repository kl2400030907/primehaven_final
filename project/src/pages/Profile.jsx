import { useState } from 'react'
import { User, Mail, Phone, Shield } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { Input } from '../components/FormControls'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { RoleBadge } from '../components/Badge'

export default function Profile() {
  const { user } = useAuth()
  const toast = useToast()
  const [form, setForm] = useState({
    fullName: user?.username || '',
    email: user?.email || '',
    phone: user?.phone || '',
  })

  const save = (e) => {
    e.preventDefault()
    toast.info('Profile updates are sent to your backend auth service. Connect the update endpoint to persist changes.')
  }

  return (
    <div>
      <PageHeader title="My Profile" subtitle="Manage your account information." />
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="card p-6 text-center lg:col-span-1">
          <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-navy-700 text-2xl font-bold text-white">
            {user?.username?.[0]?.toUpperCase() || 'U'}
          </div>
          <h3 className="mt-4 font-display text-lg font-bold text-navy-900">{user?.username}</h3>
          <p className="text-sm text-navy-500">{user?.email || '—'}</p>
          <div className="mt-3 flex justify-center">
            <RoleBadge role={user?.role} />
          </div>
        </div>
        <form onSubmit={save} className="card space-y-4 p-6 lg:col-span-2">
          <Input label="Full name" icon={User} value={form.fullName} onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))} />
          <Input label="Email" type="email" icon={Mail} value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
          <Input label="Phone" icon={Phone} value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
          <div className="flex items-center gap-2 rounded-lg bg-navy-50 px-4 py-3 text-sm text-navy-600">
            <Shield className="h-4 w-4 text-teal-600" />
            Role: <RoleBadge role={user?.role} /> — managed by your administrator.
          </div>
          <div className="flex justify-end">
            <button className="btn-primary" type="submit">Save changes</button>
          </div>
        </form>
      </div>
    </div>
  )
}
