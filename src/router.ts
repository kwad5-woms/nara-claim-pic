import type { MouseEvent } from 'react'

export function currentRoute() {
  return location.pathname.replace(/^\/+|\/+$/g, '') || 'dashboard'
}

export function subscribeRoute(listener: () => void) {
  window.addEventListener('popstate', listener)
  return () => window.removeEventListener('popstate', listener)
}

export function navigate(to: string, replace = false) {
  const path = to.startsWith('/') ? to : '/' + to
  if (location.pathname !== path) {
    window.history[replace ? 'replaceState' : 'pushState'](null, '', path)
    window.dispatchEvent(new PopStateEvent('popstate'))
  }
}

export function navigateLink(event: MouseEvent<HTMLAnchorElement>) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const href = event.currentTarget.getAttribute('href')
  if (!href || !href.startsWith('/')) return
  event.preventDefault()
  navigate(href)
}
