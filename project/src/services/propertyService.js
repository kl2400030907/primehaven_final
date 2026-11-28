import api from './apiClient'
import { DEMO_DATA_MODE, demoData } from './demoData'

function propertyPayload(payload) {
  return {
    title: payload.title,
    location: payload.location,
    price: Number(payload.price),
    type: payload.type,
    status: payload.status,
  }
}

export const propertyService = {
  list: (params) => (DEMO_DATA_MODE ? demoData.properties.list() : api.get('/api/properties', { params }).then((r) => r.data)),
  get: (id) => (DEMO_DATA_MODE ? demoData.properties.get(id) : api.get(`/api/properties/${id}`).then((r) => r.data)),
  create: (payload) => (DEMO_DATA_MODE ? demoData.properties.create(payload) : api.post('/api/properties', propertyPayload(payload)).then((r) => r.data)),
  update: (id, payload) => (DEMO_DATA_MODE ? demoData.properties.update(id, payload) : api.put(`/api/properties/${id}`, propertyPayload(payload)).then((r) => r.data)),
  remove: (id) => (DEMO_DATA_MODE ? demoData.properties.remove(id) : api.delete(`/api/properties/${id}`).then((r) => r.data)),
}
