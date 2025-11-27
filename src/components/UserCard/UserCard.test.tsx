import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { UserCard } from './UserCard'

describe('UserCard Component', () => {
  const defaultProps = {
    name: 'John Doe',
    role: 'Software Engineer',
    status: 'active' as const,
    avatarUrl: 'https://example.com/avatar.jpg',
  }

  it('renders with required props', () => {
    render(<UserCard {...defaultProps} />)

    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('Software Engineer')).toBeInTheDocument()
    expect(screen.getByText('Active')).toBeInTheDocument()
  })

  it('renders compact variant correctly', () => {
    render(<UserCard {...defaultProps} variant="compact" />)

    const card = screen.getByTestId('user-card')
    expect(card).toBeInTheDocument()
    
    // Compact variant should show name and role
    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('Software Engineer')).toBeInTheDocument()
    
    // Should NOT show contact info in compact mode
    expect(screen.queryByText('john@example.com')).not.toBeInTheDocument()
  })

  it('renders full variant with contact information', () => {
    render(
      <UserCard
        {...defaultProps}
        variant="full"
        email="john@example.com"
        phone="+1234567890"
        website="example.com"
      />
    )

    // Should show contact info
    expect(screen.getByText('john@example.com')).toBeInTheDocument()
    expect(screen.getByText('+1234567890')).toBeInTheDocument()
    expect(screen.getByText('example.com')).toBeInTheDocument()
  })

  it('displays correct status badge variants', () => {
    const { rerender } = render(<UserCard {...defaultProps} status="active" />)
    expect(screen.getByText('Active')).toBeInTheDocument()

    rerender(<UserCard {...defaultProps} status="away" />)
    expect(screen.getByText('Away')).toBeInTheDocument()

    rerender(<UserCard {...defaultProps} status="inactive" />)
    expect(screen.getByText('Inactive')).toBeInTheDocument()
  })

  it('renders avatar fallback with initials', () => {
    render(<UserCard {...defaultProps} />)
    
    // Fallback should show initials
    expect(screen.getByText('JD')).toBeInTheDocument()
  })

  it('applies custom className', () => {
    render(<UserCard {...defaultProps} className="custom-class" />)
    
    const card = screen.getByTestId('user-card')
    expect(card).toHaveClass('custom-class')
  })
})