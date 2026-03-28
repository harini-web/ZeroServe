// axios.js
import axios from 'axios'
import { tokenStorage } from '../utils/storage'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
})

api.interceptors.request.use((config) => {
  const token = tokenStorage.getAccess()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    if (error.response?.status === 401 && !originalRequest?._retry) {
      originalRequest._retry = true
      const refresh = tokenStorage.getRefresh()

      if (!refresh) {
        return Promise.reject(error)
      }

      try {
        const res = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/auth/refresh/`, { refresh })
        const newAccess = res.data?.data?.access || res.data?.access

        if (newAccess) {
          tokenStorage.setAccess(newAccess)
          originalRequest.headers.Authorization = `Bearer ${newAccess}`
          return api(originalRequest)
        }
      } catch (refreshError) {
        tokenStorage.clearTokens()
        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  }
)

export default api
