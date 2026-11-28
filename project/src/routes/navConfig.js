import {
  LayoutDashboard, Home, MessageSquare, CalendarClock, CreditCard, User, LogOut,
  Building2, Plus, Settings as SettingsIcon, Users, ShieldCheck, BarChart3, FolderKanban,
} from 'lucide-react'
import { ROLES } from '../utils/helpers'

export const clientNav = [
  { label: 'Dashboard', path: '/client', icon: LayoutDashboard },
  { label: 'Browse Properties', path: '/client/properties', icon: Building2 },
  { label: 'My Inquiries', path: '/client/inquiries', icon: MessageSquare },
  { label: 'My Visits', path: '/client/visits', icon: CalendarClock },
  { label: 'Payments', path: '/client/payments', icon: CreditCard },
  { label: 'Profile', path: '/client/profile', icon: User },
]

export const agentNav = [
  { label: 'Dashboard', path: '/agent', icon: LayoutDashboard },
  { label: 'My Properties', path: '/agent/properties', icon: Building2 },
  { label: 'Add Property', path: '/agent/properties/new', icon: Plus },
  { label: 'Inquiries', path: '/agent/inquiries', icon: MessageSquare },
  { label: 'Visit Management', path: '/agent/visits', icon: CalendarClock },
  { label: 'Profile', path: '/agent/profile', icon: User },
]

export const adminNav = [
  { label: 'Dashboard', path: '/admin', icon: LayoutDashboard },
  { label: 'User Management', path: '/admin/users', icon: Users },
  { label: 'Agent Management', path: '/admin/agents', icon: ShieldCheck },
  { label: 'Client Management', path: '/admin/clients', icon: Users },
  { label: 'Property Management', path: '/admin/properties', icon: Building2 },
  { label: 'Inquiry Management', path: '/admin/inquiries', icon: MessageSquare },
  { label: 'Visit Management', path: '/admin/visits', icon: CalendarClock },
  { label: 'Payment Monitoring', path: '/admin/payments', icon: CreditCard },
  { label: 'Reports & Analytics', path: '/admin/reports', icon: BarChart3 },
  { label: 'Settings', path: '/admin/settings', icon: SettingsIcon },
]

export const roleLabels = {
  [ROLES.CLIENT]: 'Client',
  [ROLES.AGENT]: 'Agent',
  [ROLES.ADMIN]: 'Administrator',
}
