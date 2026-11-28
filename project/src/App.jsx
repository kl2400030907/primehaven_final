import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { ToastProvider } from './context/ToastContext'
import { RequireAuth, RequireRole, RedirectIfAuthed } from './routes/guards'
import DashboardLayout from './layouts/DashboardLayout'
import { clientNav, agentNav, adminNav, roleLabels } from './routes/navConfig'
import { ROLES } from './utils/helpers'

// Auth
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import ForgotPassword from './pages/auth/ForgotPassword'

// Client
import ClientDashboard from './pages/client/ClientDashboard'
import BrowseProperties from './pages/client/BrowseProperties'
import PropertyDetails from './pages/client/PropertyDetails'
import MyInquiries from './pages/client/MyInquiries'
import MyVisits from './pages/client/MyVisits'
import Payments from './pages/client/Payments'
import Profile from './pages/Profile'

// Agent
import AgentDashboard from './pages/agent/AgentDashboard'
import MyProperties from './pages/agent/MyProperties'
import AddProperty from './pages/agent/AddProperty'
import AgentPropertyDetails from './pages/agent/AgentPropertyDetails'
import AgentInquiries from './pages/agent/AgentInquiries'
import AgentVisits from './pages/agent/AgentVisits'

// Admin
import AdminDashboard from './pages/admin/AdminDashboard'
import UserManagement from './pages/admin/UserManagement'
import AdminProperties from './pages/admin/AdminProperties'
import AdminInquiries from './pages/admin/AdminInquiries'
import AdminVisits from './pages/admin/AdminVisits'
import AdminPayments from './pages/admin/AdminPayments'
import ReportsAnalytics from './pages/admin/ReportsAnalytics'
import AdminSettings from './pages/admin/AdminSettings'

// Misc
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />

            {/* Auth */}
            <Route path="/login" element={<RedirectIfAuthed><Login /></RedirectIfAuthed>} />
            <Route path="/register" element={<RedirectIfAuthed><Register /></RedirectIfAuthed>} />
            <Route path="/forgot-password" element={<ForgotPassword />} />

            {/* Client */}
            <Route
              path="/client"
              element={
                <RequireRole roles={[ROLES.CLIENT]}>
                  <DashboardLayout navItems={clientNav} roleLabel={roleLabels[ROLES.CLIENT]} accent="teal" />
                </RequireRole>
              }
            >
              <Route index element={<ClientDashboard />} />
              <Route path="properties" element={<BrowseProperties />} />
              <Route path="properties/:id" element={<PropertyDetails />} />
              <Route path="inquiries" element={<MyInquiries />} />
              <Route path="visits" element={<MyVisits />} />
              <Route path="payments" element={<Payments />} />
              <Route path="profile" element={<Profile />} />
            </Route>

            {/* Agent */}
            <Route
              path="/agent"
              element={
                <RequireRole roles={[ROLES.AGENT]}>
                  <DashboardLayout navItems={agentNav} roleLabel={roleLabels[ROLES.AGENT]} accent="navy" />
                </RequireRole>
              }
            >
              <Route index element={<AgentDashboard />} />
              <Route path="properties" element={<MyProperties />} />
              <Route path="properties/new" element={<AddProperty />} />
              <Route path="properties/:id" element={<AgentPropertyDetails />} />
              <Route path="inquiries" element={<AgentInquiries />} />
              <Route path="visits" element={<AgentVisits />} />
              <Route path="profile" element={<Profile />} />
            </Route>

            {/* Admin */}
            <Route
              path="/admin"
              element={
                <RequireRole roles={[ROLES.ADMIN]}>
                  <DashboardLayout navItems={adminNav} roleLabel={roleLabels[ROLES.ADMIN]} accent="navy" />
                </RequireRole>
              }
            >
              <Route index element={<AdminDashboard />} />
              <Route path="users" element={<UserManagement />} />
              <Route path="agents" element={<UserManagement roleFilter={ROLES.AGENT} title="Agent Management" />} />
              <Route path="clients" element={<UserManagement roleFilter={ROLES.CLIENT} title="Client Management" />} />
              <Route path="properties" element={<AdminProperties />} />
              <Route path="inquiries" element={<AdminInquiries />} />
              <Route path="visits" element={<AdminVisits />} />
              <Route path="payments" element={<AdminPayments />} />
              <Route path="reports" element={<ReportsAnalytics />} />
              <Route path="settings" element={<AdminSettings />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  )
}
