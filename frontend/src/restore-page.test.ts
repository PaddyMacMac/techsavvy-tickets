import { afterEach, describe, expect, it, vi } from 'vitest'
import { restorePage } from './restore-page'

afterEach(() => {
  vi.unstubAllEnvs()
  window.history.replaceState(null, '', '/')
})

describe('restorePage', () => {
  it('restores a Pages fallback URL including its query and fragment', () => {
    const path = '/demo?view=client#details'
    window.history.replaceState(null, '', `/?pages-redirect=${encodeURIComponent(path)}`)

    restorePage()

    expect(window.location.pathname + window.location.search + window.location.hash).toBe(path)
  })

  it('does not redirect to another origin', () => {
    window.history.replaceState(null, '', '/?pages-redirect=%2F%2Fevil.example%2F')

    restorePage()

    expect(window.location.pathname).toBe('/')
    expect(window.location.search).toContain('pages-redirect')
  })

  it('only restores paths within the configured Pages base', () => {
    vi.stubEnv('BASE_URL', '/techsavvy-tickets/')
    window.history.replaceState(null, '', '/techsavvy-tickets/?pages-redirect=%2Ftechsavvy-tickets%2Fdemo%3Fview%3Dclient')

    restorePage()

    expect(window.location.pathname + window.location.search).toBe('/techsavvy-tickets/demo?view=client')

    window.history.replaceState(null, '', '/techsavvy-tickets/?pages-redirect=%2Fother%2Fdemo')
    restorePage()
    expect(window.location.pathname).toBe('/techsavvy-tickets/')
  })

  it('leaves normal query strings on other routes alone', () => {
    window.history.replaceState(null, '', '/demo?pages-redirect=%2Flogin')

    restorePage()

    expect(window.location.pathname).toBe('/demo')
  })
})
