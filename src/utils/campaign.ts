const STORAGE_KEY = 'cs-utm'

function utmsFrom(entries: Iterable<[string, unknown]>) {
  const utms: Record<string, string> = {}
  for (const [key, value] of entries) {
    if (key.startsWith('utm_') && typeof value === 'string' && value.trim()) {
      utms[key] ??= value
    }
  }
  return utms
}

export function rememberCampaign() {
  const current = utmsFrom(new URLSearchParams(location.search))
  if (!Object.keys(current).length) return
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(current))
  } catch {
    // Links can still forward the campaign from the current URL.
  }
}

export function readCampaign() {
  const current = utmsFrom(new URLSearchParams(location.search))
  if (Object.keys(current).length) return current

  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? '{}')
    if (saved && typeof saved === 'object') return utmsFrom(Object.entries(saved))
  } catch {
    // Storage can be blocked or contain malformed data.
  }
  return {}
}

/** Decorate a link before the browser handles the interaction and follows it. */
export function forwardCampaign(event: Event) {
  const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]:not([download])') : null
  if (!link || link.origin !== location.origin || !['http:', 'https:'].includes(link.protocol)) return

  const href = link.getAttribute('href')?.trim()
  if (!href || href.startsWith('#')) return

  const destination = new URL(link.href)
  if (destination.pathname === location.pathname && destination.hash && !destination.search) {
    if (location.search) link.href = destination.hash
    return
  }

  // An explicitly tagged link starts its own campaign.
  if (Object.keys(utmsFrom(destination.searchParams)).length) return

  const campaign = Object.entries(readCampaign())
  if (!campaign.length) return
  for (const [key, value] of campaign) destination.searchParams.set(key, value)
  link.href = destination.pathname + destination.search + destination.hash
}
