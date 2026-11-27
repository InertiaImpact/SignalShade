// Keep control intent local to this browser, scoped by the caller's workspace and device key.
export function controlPreference(key: string, value?: string | null) {
  try {
    if (value !== undefined) {
      if (value === null) localStorage.removeItem(key)
      else localStorage.setItem(key, value)
      sessionStorage.removeItem(key)
      return
    }
    const saved = localStorage.getItem(key)
    if (saved !== null) return saved
    const legacy = sessionStorage.getItem(key)
    if (legacy !== null) {
      localStorage.setItem(key, legacy)
      sessionStorage.removeItem(key)
    }
    return legacy
  } catch {
    // Storage restrictions still allow manual control for the current session.
    try {
      if (value === undefined) return sessionStorage.getItem(key)
      if (value === null) sessionStorage.removeItem(key)
      else sessionStorage.setItem(key, value)
    } catch {
      // Control remains available in memory when browser storage is unavailable.
    }
  }
}
