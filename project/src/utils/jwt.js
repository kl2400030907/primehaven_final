/**
 * Decode a JWT payload without verifying signature.
 * Verification happens on the backend — this is only for UI routing.
 */
export function decodeJwt(token) {
  if (!token || typeof token !== 'string') return null
  const parts = token.split('.')
  if (parts.length !== 3) return null
  try {
    const payload = parts[1]
    const normalized = payload.replace(/-/g, '+').replace(/_/g, '/')
    const json = atob(normalized)
    return JSON.parse(decodeURIComponent(escape(json)))
  } catch {
    return null
  }
}

export function isTokenExpired(token) {
  const payload = decodeJwt(token)
  if (!payload) return true
  if (!payload.exp) return false
  return Date.now() >= payload.exp * 1000
}

export function extractRole(token) {
  const payload = decodeJwt(token)
  if (!payload) return null
  // Try common claim shapes
  const role =
    payload.role ||
    payload.roles ||
    payload.authorities ||
    (payload['cognito:groups'] && payload['cognito:groups'][0]) ||
    payload.sub_role
  if (!role) return null
  if (Array.isArray(role)) {
    return role.find((r) => typeof r === 'string') || null
  }
  if (typeof role === 'string') {
    return role.replace(/^ROLE_/, '').toUpperCase()
  }
  return null
}

export function extractUserId(token) {
  const payload = decodeJwt(token)
  if (!payload) return null
  return payload.userId || payload.uid || payload.id || payload.sub || null
}

export function extractUsername(token) {
  const payload = decodeJwt(token)
  if (!payload) return null
  return payload.username || payload.preferred_username || payload.name || payload.email || null
}
