import { setData, getData } from '@/lib/utils'

describe('LocalStorage utils', () => {
  beforeEach(() => localStorage.clear())

  it('saves and retrieves data', () => {
    const key = 'jobs'
    const val = [{ id: 'job-1', title: 'Frontend Dev' }]
    setData(key, val)
    expect(getData(key)).toEqual(val)
  })

  it('returns empty array if key not found', () => {
    expect(getData('unknown')).toEqual([])
  })
})
