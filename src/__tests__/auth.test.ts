import { AuthAPI } from '@/lib/localDB/auth'
import { seedDefaultUsers } from '@/lib/localDB/seed'

beforeEach(() => {
  localStorage.clear()
  seedDefaultUsers()
})

describe('AuthAPI', () => {
  it('registers a new user', () => {
    const user = AuthAPI.register('new@hiringplatform.com', '1234', 'candidate')
    expect(user.email).toBe('new@hiringplatform.com')
  })

  it('throws error for duplicate email', () => {
    expect(() => AuthAPI.register('admin@hiringplatform.com', '1234', 'admin')).toThrow()
  })

  it('logs in an existing user', async () => {
    const user = await AuthAPI.login('admin@hiringplatform.com', 'admin123')
    expect(user.role).toBe('admin')
  })

  it('handles magic link login', () => {
    const ok = AuthAPI.magicLink('employee@hiringplatform.com')
    expect(ok).toBe(true)
  })

  it('returns current user and supports logout', async () => {
    await AuthAPI.login('admin@hiringplatform.com', 'admin123')
    const user = AuthAPI.current()
    expect(user?.email).toBe('admin@hiringplatform.com')
    AuthAPI.logout()
    expect(AuthAPI.current()).toBeNull()
  })
})
