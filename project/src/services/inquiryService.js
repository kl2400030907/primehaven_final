import api from './apiClient'
import { DEMO_DATA_MODE, demoData } from './demoData'

function mapInquiry(inquiry) {
  if (!inquiry || typeof inquiry !== 'object') return inquiry
  return { ...inquiry, id: inquiry.inquiryId ?? inquiry.id }
}

function mapInquiries(response) {
  if (Array.isArray(response)) return response.map(mapInquiry)
  if (Array.isArray(response?.content)) return { ...response, content: response.content.map(mapInquiry) }
  return mapInquiry(response)
}

function inquiryPayload(payload) {
  return {
    propertyId: payload.propertyId,
    message: payload.message,
    ...(payload.status ? { status: payload.status } : {}),
  }
}

function visitDatePayload(payload) {
  const visitDate = payload.visitDate
  return {
    visitDate: typeof visitDate === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(visitDate)
      ? `${visitDate}:00`
      : visitDate,
  }
}

export const inquiryService = {
  list: (params) => (DEMO_DATA_MODE ? demoData.inquiries.list() : api.get('/api/inquiries', { params }).then((r) => mapInquiries(r.data))),
  myInquiries: () => api.get('/api/inquiries/my-inquiries').then((r) => mapInquiries(r.data)),
  get: (id) => (DEMO_DATA_MODE ? demoData.inquiries.get(id) : api.get(`/api/inquiries/${id}`).then((r) => mapInquiries(r.data))),
  create: (payload) => (DEMO_DATA_MODE ? demoData.inquiries.create(payload) : api.post('/api/inquiries', inquiryPayload(payload)).then((r) => mapInquiries(r.data))),
  update: (id, payload) => (DEMO_DATA_MODE ? demoData.inquiries.update(id, payload) : api.put(`/api/inquiries/${id}`, inquiryPayload(payload)).then((r) => mapInquiries(r.data))),
  remove: (id) => (DEMO_DATA_MODE ? demoData.inquiries.remove(id) : api.delete(`/api/inquiries/${id}`).then((r) => r.data)),
  byProperty: (propertyId) => (DEMO_DATA_MODE ? demoData.inquiries.byProperty(propertyId) : api.get(`/api/inquiries/property/${propertyId}`).then((r) => mapInquiries(r.data))),
  byUser: (userId) => (DEMO_DATA_MODE ? demoData.inquiries.byUser(userId) : api.get(`/api/inquiries/user/${userId}`).then((r) => mapInquiries(r.data))),
  byStatus: (status) => (DEMO_DATA_MODE ? demoData.inquiries.byStatus(status) : api.get(`/api/inquiries/status/${status}`).then((r) => mapInquiries(r.data))),
  scheduleVisit: (inquiryId, payload) => (DEMO_DATA_MODE ? demoData.inquiries.scheduleVisit(inquiryId, payload) : api.post(`/api/inquiries/${inquiryId}/schedule-visit`, visitDatePayload(payload)).then((r) => r.data)),
}
