import { render, screen } from '@testing-library/react'
import CandidateTable from '@/components/CandidateTable'
import { Candidate } from '@/lib/localDB/types'

const mockCandidates: Candidate[] = [
  {
    id: 'cand-001',
    jobId: 'job-1',
    full_name: 'Aurelia Yuki',
    email: 'aurelia@example.com',
    phone: '081234567890',
    gender: 'Female',
    domicile: 'Jakarta',
    linkedin_link: 'https://linkedin.com/in/aurelia',
    date_of_birth: '1998-01-01',
    photo_url: '/avatars/female-1.png',
  },
]

describe('CandidateTable', () => {
  it('renders candidate row', () => {
    render(<CandidateTable jobId="job-1" candidates={mockCandidates} />)
    expect(screen.getByText('Aurelia Yuki')).toBeInTheDocument()
  })

  it('renders empty state', () => {
    render(<CandidateTable jobId="job-1" candidates={[]} />)
    expect(screen.getByText(/No candidates found/i)).toBeInTheDocument()
  })
})
