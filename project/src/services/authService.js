import api from './apiClient'
import { DEMO_DATA_MODE, demoData } from './demoData'

export const authService = {
  login: (payload) =>
    DEMO_DATA_MODE
      ? demoData.auth.login(payload)
      : api.post('/api/auth/login', { username: payload.username, password: payload.password }).then((r) => r.data),
  register: (payload) =>
    DEMO_DATA_MODE
      ? demoData.auth.register(payload)
      : api
          .post('/api/auth/register', {
            username: payload.username,
            password: payload.password,
            role: payload.role,
          })
          .then((r) => r.data),
}
