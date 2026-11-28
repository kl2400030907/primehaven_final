import api from './apiClient'
import { DEMO_DATA_MODE, demoData } from './demoData'

function mapVisit(visit) {
  if (!visit || typeof visit !== 'object') return visit
  return { ...visit, id: visit.visitId ?? visit.id }
}

function mapVisits(response) {
  if (Array.isArray(response)) return response.map(mapVisit)
  if (Array.isArray(response?.content)) return { ...response, content: response.content.map(mapVisit) }
  return mapVisit(response)
}

function visitPayload(payload) {
  const visitDate = payload.visitDate
  return {
    propertyId: payload.propertyId,
    visitDate: typeof visitDate === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(visitDate)
      ? `${visitDate}:00`
      : visitDate,
  }
}

export const visitService = {
  list: (params) => (DEMO_DATA_MODE ? demoData.visits.list() : api.get('/api/visits', { params }).then((r) => mapVisits(r.data))),
  get: (id) => (DEMO_DATA_MODE ? demoData.visits.get(id) : api.get(`/api/visits/${id}`).then((r) => mapVisits(r.data))),
  create: (payload) => (DEMO_DATA_MODE ? demoData.visits.create(payload) : api.post('/api/visits', visitPayload(payload)).then((r) => mapVisits(r.data))),
  update: (id, payload) => (DEMO_DATA_MODE ? demoData.visits.update(id, payload) : api.put(`/api/visits/${id}`, visitPayload(payload)).then((r) => mapVisits(r.data))),
  remove: (id) => (DEMO_DATA_MODE ? demoData.visits.remove(id) : api.delete(`/api/visits/${id}`).then((r) => r.data)),
  byProperty: (propertyId) => (DEMO_DATA_MODE ? demoData.visits.byProperty(propertyId) : api.get(`/api/visits/property/${propertyId}`).then((r) => mapVisits(r.data))),
  byUser: (userId) => (DEMO_DATA_MODE ? demoData.visits.byUser(userId) : api.get(`/api/visits/user/${userId}`).then((r) => mapVisits(r.data))),
}
