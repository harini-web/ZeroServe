// deliveryApi.js
import api from './axios'

export const deliveryApi = {
  suggestions: async (params = {}) => (await api.get('/delivery/suggestions/', { params })).data,
  detail: async (id) => (await api.get(`/delivery/${id}/`)).data,
  timeline: async (id) => (await api.get(`/delivery/${id}/timeline/`)).data,
  updateStatus: async (id, payload) => (await api.post(`/delivery/${id}/status/`, payload)).data,
}
