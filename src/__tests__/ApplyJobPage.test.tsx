import { render, screen, fireEvent } from '@testing-library/react'
import ApplyJobPage from '@/app/jobs/apply/[id]/page'
import { useMockDB } from '@/lib/localDB/useMockDB'

jest.mock('@/lib/localDB/useMockDB', () => ({
  useMockDB: jest.fn(),
}))

const mockJob = { id: 'job-1', title: 'Frontend Developer' }

describe('ApplyJobPage', () => {
  beforeEach(() => {
    ;(useMockDB as jest.Mock).mockReturnValue({
      getJobById: () => mockJob,
      addCandidate: jest.fn(),
    })
  })

  it('renders job title', () => {
    render(<ApplyJobPage />)
    expect(screen.getByText(/Frontend Developer/i)).toBeInTheDocument()
  })

  it('shows validation errors when empty submit', () => {
    render(<ApplyJobPage />)
    fireEvent.click(screen.getByText(/Submit Application/i))
    expect(screen.getByText(/Full name is required/i)).toBeInTheDocument()
  })
})
