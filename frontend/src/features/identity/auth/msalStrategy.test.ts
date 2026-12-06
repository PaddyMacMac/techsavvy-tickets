import { afterEach, describe, expect, it, vi } from 'vitest'
import { createMsalStrategy } from './msalStrategy'

const mocks = vi.hoisted(() => ({
  configure: vi.fn(),
  logoutRedirect: vi.fn(),
}))

vi.mock('@azure/msal-browser', () => ({
  PublicClientApplication: class {
    constructor(config: unknown) { mocks.configure(config) }
    async initialize() {}
    async handleRedirectPromise() { return null }
    getAllAccounts() { return [] }
    getActiveAccount() { return null }
    logoutRedirect = mocks.logoutRedirect
  },
}))

afterEach(() => {
  vi.unstubAllEnvs()
  vi.clearAllMocks()
})

describe('createMsalStrategy', () => {
  it('uses the deployed base path for sign-in and sign-out redirects', async () => {
    vi.stubEnv('BASE_URL', '/techsavvy-tickets/')
    const strategy = createMsalStrategy({ tenantId: 'tenant', clientId: 'client' })
    const redirectUri = `${window.location.origin}/techsavvy-tickets/`

    await strategy.initialise()
    await strategy.signOut()

    expect(mocks.configure).toHaveBeenCalledWith(expect.objectContaining({
      auth: expect.objectContaining({ redirectUri }),
    }))
    expect(mocks.logoutRedirect).toHaveBeenCalledWith(expect.objectContaining({
      postLogoutRedirectUri: redirectUri,
    }))
  })
})
