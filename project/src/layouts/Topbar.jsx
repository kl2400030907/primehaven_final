import { Menu, Bell, Search } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { DEMO_DATA_MODE } from '../services/demoData'

export default function Topbar({ onMenu }) {
  const { user } = useAuth()
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-navy-100 bg-white/90 px-4 backdrop-blur sm:px-6 lg:px-8">
      <button onClick={onMenu} className="text-navy-500 lg:hidden">
        <Menu className="h-6 w-6" />
      </button>
      <div className="hidden flex-1 sm:flex">
        <div className="relative max-w-sm flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-300" />
          <input
            className="input-field pl-9"
            placeholder="Search properties, inquiries…"
          />
        </div>
      </div>
      <div className="ml-auto flex items-center gap-3">
        {DEMO_DATA_MODE && (
          <span className="hidden rounded-full bg-warning-100 px-2.5 py-0.5 text-xs font-medium text-warning-700 sm:inline">
            Demo data
          </span>
        )}
        <button className="relative grid h-9 w-9 place-items-center rounded-lg text-navy-500 hover:bg-navy-50">
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-teal-500 ring-2 ring-white" />
        </button>
        <div className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-navy-700 text-sm font-semibold text-white">
            {user?.username?.[0]?.toUpperCase() || 'U'}
          </div>
          <div className="hidden text-right sm:block">
            <p className="text-sm font-semibold text-navy-900">{user?.username || 'User'}</p>
            <p className="text-xs text-navy-500">{user?.role || ''}</p>
          </div>
        </div>
      </div>
    </header>
  )
}
