const TOKEN_KEY = 'primehaven.token'

/**
 * JWT is kept in sessionStorage (per-tab, cleared on close) rather than
 * localStorage to reduce exposure. The app reads it via this module only.
 * Passwords are never stored anywhere.
 */
export const tokenStorage = {
  get() {
    try {
      return sessionStorage.getItem(TOKEN_KEY) || null
    } catch {
      return null
    }
  },
  set(token) {
    try {
      sessionStorage.setItem(TOKEN_KEY, token)
    } catch {
      /* ignore */
    }
  },
  clear() {
    try {
      sessionStorage.removeItem(TOKEN_KEY)
    } catch {
      /* ignore */
    }
  },
}
