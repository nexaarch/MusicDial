import { useCallback, useEffect, useState } from 'react'

export type RouteName = 'home' | 'coaches' | 'coach' | 'bookings' | 'onboard' | 'signin' | 'workshops'

export interface Route {
  name: RouteName
  id: string | null
  query: URLSearchParams
}

function parseHash(): Route {
  const raw = window.location.hash.replace(/^#\/?/, '')
  const [pathname, search = ''] = raw.split('?')
  const segments = pathname.split('/').filter(Boolean)
  const allowed: RouteName[] = ['home', 'coaches', 'coach', 'bookings', 'onboard', 'signin', 'workshops']
  const name = (segments[0] as RouteName) || 'home'
  return {
    name: allowed.includes(name) ? name : 'home',
    id: segments[1] ?? null,
    query: new URLSearchParams(search),
  }
}

export function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(parseHash)

  useEffect(() => {
    const onChange = () => {
      setRoute(parseHash())
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}

export function navigate(path: string): void {
  const target = `#${path.startsWith('/') ? path : `/${path}`}`
  if (window.location.hash === target) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  window.location.hash = target
}

export function useScrollFlag(): boolean {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return scrolled
}

export function useEscape(onEscape: () => void): void {
  const handler = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === 'Escape') onEscape()
    },
    [onEscape],
  )
  useEffect(() => {
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [handler])
}
