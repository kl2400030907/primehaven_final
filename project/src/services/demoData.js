/**
 * Optional app-wide sample data and account-scoped client history previews.
 * Client previews are stored separately per authenticated account and are
 * not backend records or payment confirmations.
 */

const RAW = {
  properties: [
    { id: 1, title: 'Lakeview 3BHK Apartment', location: 'Indiranagar, Bengaluru', price: 8500000, type: 'APARTMENT', status: 'AVAILABLE', bedrooms: 3, bathrooms: 2, area: 1450, imageUrl: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Spacious 3BHK with panoramic lake views, premium fittings, and two covered parking spaces. Close to metro and tech parks.' },
    { id: 2, title: 'Modern Villa with Pool', location: 'Whitefield, Bengaluru', price: 22000000, type: 'VILLA', status: 'AVAILABLE', bedrooms: 4, bathrooms: 4, area: 3200, imageUrl: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Contemporary villa with private pool, landscaped garden, and home automation. Gated community with clubhouse.' },
    { id: 3, title: 'Compact Studio near Tech Park', location: 'Electronic City, Bengaluru', price: 3200000, type: 'STUDIO', status: 'AVAILABLE', bedrooms: 1, bathrooms: 1, area: 450, imageUrl: 'https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Ideal for professionals. Fully furnished studio walking distance to IT campuses.' },
    { id: 4, title: 'Premium Commercial Space', location: 'MG Road, Bengaluru', price: 45000000, type: 'COMMERCIAL', status: 'SOLD', bedrooms: null, bathrooms: 2, area: 2400, imageUrl: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Ground-floor retail space on a high-footfall corridor. Grade-A building with ample parking.' },
    { id: 5, title: 'Independent Family House', location: 'Jubilee Hills, Hyderabad', price: 18000000, type: 'HOUSE', status: 'AVAILABLE', bedrooms: 4, bathrooms: 3, area: 2600, imageUrl: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Independent house with large courtyard, modular kitchen, and rooftop terrace.' },
    { id: 6, title: 'Residential Plot', location: 'Sarjapur Road, Bengaluru', price: 6000000, type: 'PLOT', status: 'RESERVED', bedrooms: null, bathrooms: null, area: 1200, imageUrl: 'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Clear-title corner plot in a developing residential layout. Ready for construction.' },
    { id: 7, title: 'Luxury Penthouse', location: 'Koramangala, Bengaluru', price: 35000000, type: 'APARTMENT', status: 'AVAILABLE', bedrooms: 4, bathrooms: 5, area: 3800, imageUrl: 'https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Sky-high penthouse with private terrace, jacuzzi, and panoramic city views.' },
    { id: 8, title: 'Cozy 2BHK with Garden', location: 'HSR Layout, Bengaluru', price: 7200000, type: 'APARTMENT', status: 'UNAVAILABLE', bedrooms: 2, bathrooms: 2, area: 1100, imageUrl: 'https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Tastefully done 2BHK overlooking a community garden. Vastu-compliant layout.' },
    { id: 9, title: 'Waterfront Villa', location: 'Alibaug, Maharashtra', price: 48000000, type: 'VILLA', status: 'AVAILABLE', bedrooms: 5, bathrooms: 6, area: 5200, imageUrl: 'https://images.pexels.com/photos/302769/pexels-photo-302769.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Beachfront villa with infinity pool, private beach access, and servant quarters.' },
  ],
  inquiries: [
    { id: 101, propertyId: 1, userId: 501, message: 'Is the apartment still available? I would like a site visit this weekend.', status: 'PENDING', createdAt: '2026-11-20T10:30:00Z', response: null },
    { id: 102, propertyId: 2, userId: 501, message: 'What are the maintenance charges for the villa?', status: 'RESPONDED', createdAt: '2026-11-15T14:10:00Z', response: 'Maintenance is ₹8,500/month, includes clubhouse and security.' },
    { id: 103, propertyId: 5, userId: 503, message: 'Interested in the Jubilee Hills house. Is negotiation possible?', status: 'PENDING', createdAt: '2026-11-25T09:00:00Z', response: null },
    { id: 104, propertyId: 7, userId: 501, message: 'Can you share the floor plan for the penthouse?', status: 'CLOSED', createdAt: '2026-10-28T16:45:00Z', response: 'Floor plan shared via email. Closing this inquiry.' },
  ],
  visits: [
    { id: 201, propertyId: 1, userId: 501, visitDate: '2026-12-03T11:00:00Z', notes: 'Client prefers a morning slot.', status: 'SCHEDULED' },
    { id: 202, propertyId: 2, userId: 501, visitDate: '2026-11-10T15:00:00Z', notes: 'Family visit with parents.', status: 'COMPLETED' },
    { id: 203, propertyId: 5, userId: 503, visitDate: '2026-12-07T10:30:00Z', notes: 'Will check parking and ventilation.', status: 'SCHEDULED' },
    { id: 204, propertyId: 7, userId: 501, visitDate: '2026-10-20T12:00:00Z', notes: '', status: 'CANCELLED' },
  ],
  payments: [
    { paymentId: 'PREVIEW-TXN-9001', propertyId: 1, propertyTitle: 'Lakeview 3BHK Apartment', userId: 501, amount: 25000, method: 'UPI (preview)', status: 'PENDING', createdAt: '2026-11-18T13:20:00Z', demo: true },
    { paymentId: 'PREVIEW-TXN-9002', propertyId: 2, propertyTitle: 'Modern Villa with Pool', userId: 501, amount: 50000, method: 'Card (preview)', status: 'FAILED', createdAt: '2026-11-12T17:05:00Z', demo: true },
    { paymentId: 'PREVIEW-TXN-9003', propertyId: 5, propertyTitle: 'Independent Family House', userId: 503, amount: 30000, method: 'Net banking (preview)', status: 'CANCELLED', createdAt: '2026-11-26T09:40:00Z', demo: true },
    { paymentId: 'PREVIEW-TXN-9004', propertyId: 7, propertyTitle: 'Luxury Penthouse', userId: 501, amount: 75000, method: 'UPI (preview)', status: 'PENDING', createdAt: '2026-10-29T11:15:00Z', demo: true },
    { paymentId: 'PREVIEW-TXN-9005', propertyId: 3, propertyTitle: 'Compact Studio near Tech Park', userId: 503, amount: 12000, method: 'Card (preview)', status: 'FAILED', createdAt: '2026-11-22T16:30:00Z', demo: true },
  ],
}

function clone(obj) {
  return JSON.parse(JSON.stringify(obj))
}

function delay(data, ms = 350) {
  return new Promise((resolve) => setTimeout(() => resolve(clone(data)), ms))
}

function nextId(rows) {
  return rows.reduce((max, r) => Math.max(max, Number(r.id) || 0), 0) + 1
}

const DEMO_CREDENTIALS = [
  { username: 'client', password: 'password', role: 'CLIENT', email: 'client@primehaven.app', id: 501, fullName: 'Demo Client' },
  { username: 'agent', password: 'password', role: 'AGENT', email: 'agent@primehaven.app', id: 701, fullName: 'Demo Agent' },
  { username: 'admin', password: 'password', role: 'ADMIN', email: 'admin@primehaven.app', id: 901, fullName: 'Demo Admin' },
]

const CLIENT_PREVIEW_STORAGE_PREFIX = 'primehaven.clientHistory.v1'

const CLIENT_PREVIEW_SEEDS = {
  inquiries: [
    { id: 'PREVIEW-INQ-1001', propertyId: 1, propertyTitle: 'Lakeview 3BHK Apartment', propertyLocation: 'Indiranagar, Bengaluru', message: 'Is the apartment still available? I would like to arrange a visit this weekend.', status: 'PENDING', createdAt: '2026-11-27T10:30:00' },
    { id: 'PREVIEW-INQ-1002', propertyId: 2, propertyTitle: 'Modern Villa with Pool', propertyLocation: 'Whitefield, Bengaluru', message: 'Could you share details about the clubhouse and monthly maintenance?', status: 'APPROVED', createdAt: '2026-11-22T14:10:00' },
    { id: 'PREVIEW-INQ-1003', propertyId: 5, propertyTitle: 'Independent Family House', propertyLocation: 'Jubilee Hills, Hyderabad', message: 'I am interested in the house. Is there a floor plan available?', status: 'REJECTED', createdAt: '2026-11-18T09:00:00' },
    { id: 'PREVIEW-INQ-1004', propertyId: 7, propertyTitle: 'Luxury Penthouse', propertyLocation: 'Koramangala, Bengaluru', message: 'Please let me know whether two covered parking spaces are included.', status: 'PENDING', createdAt: '2026-11-15T16:45:00' },
    { id: 'PREVIEW-INQ-1005', propertyId: 3, propertyTitle: 'Compact Studio near Tech Park', propertyLocation: 'Electronic City, Bengaluru', message: 'I would like to know what appliances are included with the studio.', status: 'APPROVED', createdAt: '2026-11-10T11:20:00' },
  ],
  visits: [
    { id: 'PREVIEW-VIS-2001', propertyId: 1, propertyTitle: 'Lakeview 3BHK Apartment', propertyLocation: 'Indiranagar, Bengaluru', inquiryId: 'PREVIEW-INQ-1001', visitDate: '2026-12-03T11:00:00', status: 'SCHEDULED' },
    { id: 'PREVIEW-VIS-2002', propertyId: 2, propertyTitle: 'Modern Villa with Pool', propertyLocation: 'Whitefield, Bengaluru', inquiryId: 'PREVIEW-INQ-1002', visitDate: '2026-12-05T15:30:00', status: 'PENDING' },
    { id: 'PREVIEW-VIS-2003', propertyId: 5, propertyTitle: 'Independent Family House', propertyLocation: 'Jubilee Hills, Hyderabad', inquiryId: 'PREVIEW-INQ-1003', visitDate: '2026-11-20T10:30:00', status: 'COMPLETED' },
    { id: 'PREVIEW-VIS-2004', propertyId: 7, propertyTitle: 'Luxury Penthouse', propertyLocation: 'Koramangala, Bengaluru', inquiryId: 'PREVIEW-INQ-1004', visitDate: '2026-11-16T12:00:00', status: 'CANCELLED' },
    { id: 'PREVIEW-VIS-2005', propertyId: 3, propertyTitle: 'Compact Studio near Tech Park', propertyLocation: 'Electronic City, Bengaluru', inquiryId: 'PREVIEW-INQ-1005', visitDate: '2026-12-08T09:45:00', status: 'SCHEDULED' },
  ],
  payments: [
    { paymentId: 'PREVIEW-TXN-3001', propertyId: 1, propertyTitle: 'Lakeview 3BHK Apartment', amount: 25000, currency: 'INR', method: 'UPI (preview)', status: 'PENDING', createdAt: '2026-11-27T13:20:00' },
    { paymentId: 'PREVIEW-TXN-3002', propertyId: 2, propertyTitle: 'Modern Villa with Pool', amount: 50000, currency: 'INR', method: 'Card (preview)', status: 'FAILED', createdAt: '2026-11-21T17:05:00' },
    { paymentId: 'PREVIEW-TXN-3003', propertyId: 5, propertyTitle: 'Independent Family House', amount: 30000, currency: 'INR', method: 'Net banking (preview)', status: 'CANCELLED', createdAt: '2026-11-16T09:40:00' },
    { paymentId: 'PREVIEW-TXN-3004', propertyId: 7, propertyTitle: 'Luxury Penthouse', amount: 75000, currency: 'INR', method: 'UPI (preview)', status: 'PENDING', createdAt: '2026-11-12T11:15:00' },
  ],
}

export function getClientPreviewHistory(clientId) {
  const accountId = String(clientId ?? '').trim()
  if (!accountId) {
    throw new Error('Sign in again to load account-scoped preview records.')
  }
  if (typeof window === 'undefined' || !window.localStorage) {
    throw new Error('Local preview storage is unavailable in this environment.')
  }

  const storageKey = `${CLIENT_PREVIEW_STORAGE_PREFIX}.${encodeURIComponent(accountId)}`
  const stored = window.localStorage.getItem(storageKey)
  if (stored !== null) {
    const history = JSON.parse(stored)
    if (
      !history ||
      String(history.ownerId) !== accountId ||
      !Array.isArray(history.inquiries) ||
      !Array.isArray(history.visits) ||
      !Array.isArray(history.payments) ||
      ![...history.inquiries, ...history.visits, ...history.payments]
        .every((record) => String(record.userId) === accountId)
    ) {
      throw new Error("Stored preview history is invalid. Clear this account's preview history and reload.")
    }
    return history
  }

  const history = clone(CLIENT_PREVIEW_SEEDS)
  for (const records of Object.values(history)) {
    records.forEach((record) => {
      record.userId = accountId
    })
  }
  history.ownerId = accountId
  window.localStorage.setItem(storageKey, JSON.stringify(history))
  return history
}

// A fake, unsigned JWT whose payload decodes to the demo role/username.
function makeDemoJwt(user) {
  const header = btoa(JSON.stringify({ alg: 'none', typ: 'JWT' }))
  const payload = btoa(
    JSON.stringify({
      sub: String(user.id),
      username: user.username,
      role: user.role,
      exp: Math.floor(Date.now() / 1000) + 60 * 60 * 8,
    }),
  )
  return `${header}.${payload}.demo`
}

export const DEMO_DATA_MODE =
  String(import.meta.env.VITE_DEMO_DATA_MODE ?? 'false') === 'true'

export const demoData = {
  auth: {
    login: async ({ username, password }) => {
      const match = DEMO_CREDENTIALS.find(
        (c) => (c.username === username || c.email === username) && c.password === password,
      )
      if (!match) {
        // Allow login by role keyword for convenience in demo mode
        const inferred = DEMO_CREDENTIALS.find(
          (c) => String(username).toLowerCase().includes(c.role.toLowerCase()),
        )
        if (inferred && password) {
          return { token: makeDemoJwt(inferred), user: inferred }
        }
        const err = new Error('Invalid credentials. Try client/password, agent/password, or admin/password.')
        err.response = { status: 401, data: { message: err.message } }
        throw err
      }
      return { token: makeDemoJwt(match), user: match }
    },
    register: async (payload) => {
      const role = String(payload.role || 'CLIENT').toUpperCase()
      const user = {
        id: nextId(DEMO_CREDENTIALS) + 1000,
        username: payload.username,
        email: payload.email,
        role,
        fullName: payload.fullName,
      }
      return { token: makeDemoJwt(user), user }
    },
  },
  properties: {
    list: async () => delay(RAW.properties),
    get: async (id) => delay(RAW.properties.find((p) => String(p.id) === String(id)) || null),
    create: async (payload) => {
      const row = { ...payload, id: nextId(RAW.properties) }
      RAW.properties.unshift(row)
      return delay(row)
    },
    update: async (id, payload) => {
      const idx = RAW.properties.findIndex((p) => String(p.id) === String(id))
      if (idx >= 0) RAW.properties[idx] = { ...RAW.properties[idx], ...payload, id: Number(id) }
      return delay(RAW.properties[idx])
    },
    remove: async (id) => {
      RAW.properties = RAW.properties.filter((p) => String(p.id) !== String(id))
      return delay({ success: true })
    },
  },
  inquiries: {
    list: async () => delay(RAW.inquiries),
    get: async (id) => delay(RAW.inquiries.find((q) => String(q.id) === String(id)) || null),
    create: async (payload) => {
      const row = {
        ...payload,
        id: nextId(RAW.inquiries),
        status: 'PENDING',
        createdAt: new Date().toISOString(),
        response: null,
      }
      RAW.inquiries.unshift(row)
      return delay(row)
    },
    update: async (id, payload) => {
      const idx = RAW.inquiries.findIndex((q) => String(q.id) === String(id))
      if (idx >= 0) RAW.inquiries[idx] = { ...RAW.inquiries[idx], ...payload, id: Number(id) }
      return delay(RAW.inquiries[idx])
    },
    remove: async (id) => {
      RAW.inquiries = RAW.inquiries.filter((q) => String(q.id) !== String(id))
      return delay({ success: true })
    },
    byProperty: async (pid) => delay(RAW.inquiries.filter((q) => String(q.propertyId) === String(pid))),
    byUser: async (uid) => delay(RAW.inquiries.filter((q) => String(q.userId) === String(uid))),
    byStatus: async (status) => delay(RAW.inquiries.filter((q) => String(q.status).toUpperCase() === String(status).toUpperCase())),
    scheduleVisit: async (id, payload) => {
      const row = { id: nextId(RAW.visits), propertyId: RAW.inquiries.find((q) => String(q.id) === String(id))?.propertyId, userId: payload.userId, visitDate: payload.visitDate, notes: payload.notes || '', status: 'SCHEDULED' }
      RAW.visits.unshift(row)
      return delay(row)
    },
  },
  visits: {
    list: async () => delay(RAW.visits),
    get: async (id) => delay(RAW.visits.find((v) => String(v.id) === String(id)) || null),
    create: async (payload) => {
      const row = { ...payload, id: nextId(RAW.visits), status: payload.status || 'SCHEDULED' }
      RAW.visits.unshift(row)
      return delay(row)
    },
    update: async (id, payload) => {
      const idx = RAW.visits.findIndex((v) => String(v.id) === String(id))
      if (idx >= 0) RAW.visits[idx] = { ...RAW.visits[idx], ...payload, id: Number(id) }
      return delay(RAW.visits[idx])
    },
    remove: async (id) => {
      RAW.visits = RAW.visits.filter((v) => String(v.id) !== String(id))
      return delay({ success: true })
    },
    byProperty: async (pid) => delay(RAW.visits.filter((v) => String(v.propertyId) === String(pid))),
    byUser: async (uid) => delay(RAW.visits.filter((v) => String(v.userId) === String(uid))),
  },
  payments: {
    list: async () => delay(RAW.payments),
    get: async (id) => delay(RAW.payments.find((p) => String(p.paymentId) === String(id)) || null),
    byUser: async (uid) => delay(RAW.payments.filter((p) => String(p.userId) === String(uid))),
  },
}

export const demoCredentials = DEMO_CREDENTIALS
