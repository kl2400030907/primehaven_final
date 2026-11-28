import { NavLink, useLocation } from 'react-router-dom'
import { LogOut, X } from 'lucide-react'
import Logo from '../components/Logo'
import { useAuth } from '../context/AuthContext'
import { classNames } from '../utils/helpers'
import { useState } from 'react'
import ConfirmDialog from '../components/ConfirmDialog'

export default function Sidebar({ items, roleLabel, accent = 'teal', open, onClose }) {
  const { user, logout } = useAuth()
  const [confirmLogout, setConfirmLogout] = useState(false)
  const location = useLocation()

  const accentBg = {
    teal: 'bg-teal-500 text-white',
    navy: 'bg-navy-700 text-white',
  }[accent]

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-30 bg-navy-950/40 lg:hidden" onClick={onClose} />
      )}
      <aside
        className={classNames(
          'fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-navy-100 bg-white transition-transform duration-300 lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-navy-100 px-5">
          <Logo size="sm" />
          <button onClick={onClose} className="text-navy-400 lg:hidden">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="border-b border-navy-100 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className={classNames('grid h-10 w-10 place-items-center rounded-full font-semibold', accentBg)}>
              {user?.username?.[0]?.toUpperCase() || 'U'}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-navy-900">{user?.username || 'User'}</p>
              <p className="text-xs text-navy-500">{roleLabel}</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {items.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path))
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={classNames(
                  'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition',
                  isActive
                    ? 'bg-teal-50 text-teal-700'
                    : 'text-navy-600 hover:bg-navy-50 hover:text-navy-900',
                )}
              >
                <Icon className={classNames('h-5 w-5', isActive ? 'text-teal-600' : 'text-navy-400')} />
                {item.label}
              </NavLink>
            )
          })}
        </nav>

        <div className="border-t border-navy-100 p-3">
          <button
            onClick={() => setConfirmLogout(true)}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-error-600 transition hover:bg-error-50"
          >
            <LogOut className="h-5 w-5" /> Logout
          </button>
        </div>
      </aside>

      <ConfirmDialog
        open={confirmLogout}
        title="Log out of PrimeHaven?"
        message="You'll need to sign in again to access your dashboard."
        confirmText="Log out"
        onConfirm={() => {
          setConfirmLogout(false)
          logout()
        }}
        onCancel={() => setConfirmLogout(false)}
      />
    </>
  )
}
