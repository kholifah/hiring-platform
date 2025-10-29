import { render, screen } from '@testing-library/react'
import AdminJobsPage from '@/app/admin/jobs/page'
import { useMockDB } from '@/lib/localDB/useMockDB'

jest.mock('@/lib/localDB/useMockDB', () => ({
  useMockDB: jest.fn(),
}))

describe('AdminJobsPage', () => {
  it('renders empty state', () => {
    (useMockDB as jest.Mock).mockReturnValue({ jobs: [], loading: false })
    render(<AdminJobsPage />)
    expect(screen.getByText(/No job created yet/i)).toBeInTheDocument()
  })

  it('renders job list', () => {
    (useMockDB as jest.Mock).mockReturnValue({
      loading: false,
      jobs: [
        {
          id: 'job-1',
          title: 'Frontend Developer',
          salary_range: { display_text: 'Rp7.000.000 - Rp8.000.000' },
        },
      ],
    })
    render(<AdminJobsPage />)
    expect(screen.getByText(/Frontend Developer/i)).toBeInTheDocument()
  })
})
