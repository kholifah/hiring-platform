import { renderHook, act } from '@testing-library/react'
import { useMockDB } from '@/lib/localDB/useMockDB'
import { seedDefaultJobs, seedDefaultCandidates, seedDefaultUsers } from '@/lib/localDB/seed'

beforeEach(() => {
  localStorage.clear()
  seedDefaultUsers()
  seedDefaultJobs()
  seedDefaultCandidates()
})

describe('useMockDB', () => {
  it('loads data correctly', async () => {
    const { result } = renderHook(() => useMockDB())
    await new Promise((r) => setTimeout(r, 50))
    expect(result.current.jobs.length).toBeGreaterThan(0)
    expect(result.current.candidates.length).toBeGreaterThan(0)
  })

  it('adds a job', () => {
    const { result } = renderHook(() => useMockDB())
    act(() => {
      result.current.addJob({
        id: 'job-backend-dev',
        slug: 'backend-dev',
        title: 'Backend Developer',
        status: 'active',
        salary_range: {
          min: 7000000,
          max: 9000000,
          currency: 'Rp',
          display_text: 'Rp7.000.000 - Rp9.000.000',
        },
      })
    })
    expect(result.current.jobs.some((j) => j.slug === 'backend-dev')).toBe(true)
  })

  it('gets candidates by jobId', () => {
    const { result } = renderHook(() => useMockDB())
    const candidates = result.current.getCandidatesByJob('job-1')
    expect(candidates.length).toBeGreaterThan(0)
  })
})
