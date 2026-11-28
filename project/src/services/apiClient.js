import axios from 'axios'
import { tokenStorage } from '../utils/tokenStorage'
import { isTokenExpired } from '../utils/jwt'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/'

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 20000,
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = tokenStorage.get()
  if (token && !isTokenExpired(token)) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status
    const serverMessage = error?.response?.data?.message
    if (serverMessage) {
      error.message = serverMessage
    } else if (status === 400) {
      error.message = 'The request was invalid. Check the submitted information.'
    } else if (status === 401) {
      error.message = 'Your session is invalid or has expired. Please sign in again.'
    } else if (status === 403) {
      error.message = 'Your account is not permitted to access this resource.'
    } else if (status === 404) {
      error.message = 'The requested resource was not found.'
    } else if (status >= 500) {
      error.message = 'The server could not complete the request. Please try again later.'
    }

    if (status === 401) {
      tokenStorage.clear()
      if (!window.location.pathname.startsWith('/login')) {
        window.location.href = '/login?session=expired'
      }
    }
    return Promise.reject(error)
  },
)

export default api
export { BASE_URL }
