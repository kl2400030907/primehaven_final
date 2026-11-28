import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

export default function DashboardLayout({ navItems, roleLabel, accentColor = 'teal' }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar items={navItems} roleLabel={roleLabel} accent={accentColor} open={open} onClose={() => setOpen(false)} />
      <div className="flex flex-1 flex-col min-w-0 lg:pl-72">
        <Topbar onMenu={() => setOpen(true)} />
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl animate-fadeIn">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
