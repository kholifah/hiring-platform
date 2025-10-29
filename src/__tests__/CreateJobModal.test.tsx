import { render, screen, fireEvent } from '@testing-library/react'
import { CreateJobModal } from '@/components/CreateJobModal'

describe('CreateJobModal', () => {
  const onCreate = jest.fn()
  const onClose = jest.fn()

  it('validates required fields', () => {
    render(<CreateJobModal open={true} onCreate={onCreate} onClose={onClose} />)
    fireEvent.click(screen.getByText(/Publish Job/i))
    expect(onCreate).not.toHaveBeenCalled()
  })

  it('creates job when valid', () => {
    render(<CreateJobModal open={true} onCreate={onCreate} onClose={onClose} />)
    fireEvent.change(screen.getByPlaceholderText(/Front End Developer/i), { target: { value: 'Frontend' } })
    fireEvent.change(screen.getByPlaceholderText(/Develop, test/i), { target: { value: 'Build UI' } })
    fireEvent.change(screen.getByPlaceholderText('7.000.000'), { target: { value: '7000000' } })
    fireEvent.change(screen.getByPlaceholderText('8.000.000'), { target: { value: '8000000' } })
    fireEvent.click(screen.getByText(/Publish Job/i))
    expect(onCreate).toHaveBeenCalled()
  })
})
